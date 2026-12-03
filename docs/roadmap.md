# Roadmap: day-by-day build plan

> Works alongside [`plan.md`](plan.md), which says **what** to build and why. This file says **in what order**.
> Four chapters, one per day, each split into small steps. Every step ends with **one commit**, and the message is given.
> Tick the boxes as you go and commit this file at the end of each day, so the history shows your progress.

**Schedule:** Thu 3 → Sun 6 Dec 2026 (about 25 hours in total). Submission is on **Monday 7 Dec in the morning**, so Monday is not a work day.

---

## How to use this file

1. Work **top to bottom**. Start a step only when the app runs with **no errors** after the previous one.
2. Each step is a loop: **Do → Check in the browser → Commit**.
3. Run `git push` after every 2–3 commits, so GitHub shows progress throughout the day.
4. Times are estimates. If a step takes more than twice its estimate, check the [cut list](#if-you-fall-behind-cut-list).
5. If you change something from `plan.md`, add a row to **§11 Changes during development** in `plan.md`. Don't rewrite the earlier sections.

### Commit message rules

- Use the imperative mood and describe the change: `Add debounced Pokémon search`, `Fix pagination when search has one page`.
- Start with a verb: **Add / Show / Build / Fix / Improve / Refactor / Remove / Test / Update / Write**.
- Never use `update`, `wip`, `changes`, `fix stuff` or `final final`.
- If a step turns into two separate changes, make two commits. The messages in this file are suggestions, so adjust them to what you actually did.

### Daily routine

| When | What |
|---|---|
| **Start** | `npm run dev`, then read today's chapter and its definition of done |
| **After each step** | Check the browser **and the console** (no red errors) → `git add -A` → `git status` (no `node_modules`, `dist` or `.env`) → `git commit -m "…"` |
| **Every 2–3 commits** | `git push` |
| **End of day** | `npm run lint` → `npm run test:run` (from Day 2) → `npm run build` → tick boxes here → commit `Update roadmap after day N` → `git push` |

---

## Tonight (Wed 2 Dec): optional prep, local only, nothing on GitHub

- [x] `node -v` shows **22.22 or newer**, which React Router 8 requires. If it's older, install **Node 24 LTS**.
- [x] `git --version` works. Set `git config --global user.name` and `user.email` (use your GitHub email so commits link to your profile).
- [x] Install the VS Code **ESLint** extension.
- [x] Open `https://pokeapi.co/api/v2/pokemon/charizard` in the browser and find `types`, `stats`, `abilities`, `sprites.front_default`, `height` and `weight`.
- [x] Read `plan.md` §3 (user journey), §4 (structure) and §7 (wireframes).

---

## Version gotchas (read once before Day 1)

The tutorials may use older versions. These are the differences that will actually trip you up:

| Library | Old way (won't work or will warn) | Current way |
|---|---|---|
| React Router 8 | `import { … } from 'react-router-dom'` | `import { … } from 'react-router'` (the `react-router-dom` package was removed in v8) |
| React Router 8 | Node 18/20 | Node **22.22+** |
| MUI 9 | `<Box mt={2}>`, `<Stack alignItems="center">` (system props) | `<Box sx={{ mt: 2 }}>`, `<Stack sx={{ alignItems: 'center' }}>` |
| MUI 9 | `<TextField InputProps={…} inputProps={…}>` | `<TextField slotProps={{ input: {…}, htmlInput: {…} }}>` |
| MUI 9 | `<Dialog PaperProps={…}>` | `<Dialog slotProps={{ paper: {…} }}>` |
| MUI 9 | `<Typography paragraph>` | `<Typography sx={{ mb: 2 }}>` |
| MUI 9 | `<Grid item xs={6}>`, `direction="column"` on Grid | `<Grid size={{ xs: 6, md: 3 }}>`; use `Stack` for vertical layouts |
| MUI 9 | `<ListItemText primaryTypographyProps={…}>` | `slotProps={{ primary: {…} }}` |
| ESLint (react-hooks) | Calling `setState(...)` at the very start of a `useEffect` | Set state in the `.then()`/`.catch()` callbacks, or **derive** "loading" from other state (see step 1.11) |
| React 18 → 19 | `react-helmet` for page titles | Render `<title>` directly inside the page component |

Versions at planning time: React 19.3 · Vite 8.4 · React Router 8.5 · MUI 9.6 · Vitest 5.1.

---

## Day 1: Thu 3 Dec · Chapter 1: Foundations (~5.5 h)

**Goal:** The plan is the first commit, the design is sketched, and an empty but themed app with all 4 routes, a layout, a 404 page and a working data layer is on GitHub.

**Definition of done:** Visiting `/`, `/team`, `/pokemon/pikachu` and `/anything` shows the right placeholder page inside the layout. The Pokédex page shows "Loaded 1025 Pokémon" from the API. `npm run build` passes.

### 1.1 Create the project and commit the plan first (25 min)

- [x] Create the Vite app locally:
  ```bash
  npm create vite@latest pokemon-team-builder -- --template react
  cd pokemon-team-builder
  npm install
  git init -b main
  ```
  If `create-vite` asks whether to install and start now, either answer works. Just make sure `npm install` has run.
- [x] Copy in the planning files: `README.md` → project root (replaces Vite's README), plus `docs/plan.md`, `docs/roadmap.md` and `docs/testing.md`.
- [x] Commit **only the docs** first, so the history shows that planning came before code:
  ```bash
  git add README.md docs
  git commit -m "Add project plan, roadmap and README outline"
  ```
- [x] On GitHub, create a new repository called `pokemon-team-builder`. **Don't** add a README, .gitignore or licence there. Set visibility according to your course's instructions.
  ```bash
  git remote add origin https://github.com/<your-username>/pokemon-team-builder.git
  git push -u origin main
  ```

**Commit:** `Add project plan, roadmap and README outline`

### 1.2 Design session, before any UI code (40 min)

- [x] Re-read the wireframes in `plan.md` §7.
- [x] On paper, sketch **Pokédex, Detail and Team**, each for **mobile and desktop** (about 5 minutes each, rough is fine).
- [x] Decide on the small details: what a card shows and in which order, what the header shows on mobile, and where the Add button sits.
- [x] Check the theme colours in the WebAIM contrast checker: `#CC0000` on white text and `#1D5FA8` on white text should both be ≥ 4.5 : 1.
- [x] Photograph the sketches, shrink them to **≤ 300 KB** each, and save them as `docs/wireframes/pokedex.jpg`, `detail.jpg` and `team.jpg`.

**Commit:** `Add wireframe sketches`

### 1.3 Commit the Vite scaffold (10 min)

- [x] Open `.gitignore`. Check that it contains `node_modules` and `dist`, then add these lines at the bottom:
  ```gitignore
  # Environment files and test output
  .env
  .env.*
  !.env.example
  coverage
  Thumbs.db
  ```
- [x] Check that `npm run dev` opens the Vite demo.
- [x] Run `git add -A` and then `git status`. **`node_modules/` must not be listed.**

**Commit:** `Scaffold React app with Vite`

### 1.4 Remove the starter content (20 min)

- [x] Delete `src/App.css`, `src/index.css` (MUI's `CssBaseline` replaces it), `src/assets/` (including `react.svg`) and `public/vite.svg`, then remove the imports that pointed to them.
- [x] Make `App.jsx` return just `<h1>Pokémon Team Builder</h1>` for now.
- [x] In `index.html`, set `<html lang="en">`, `<title>Pokémon Team Builder</title>` and a `<meta name="description" …>`, and link a favicon at `/favicon.svg`. Put a simple Poké Ball SVG in `public/favicon.svg` (for example, the `CatchingPokemon` Material icon's path exported as an SVG).

**Commit:** `Remove Vite starter content`

### 1.5 Install Material UI (10 min)

- [ ] Install the packages:
  ```bash
  npm i @mui/material @emotion/react @emotion/styled @mui/icons-material @fontsource/roboto
  ```
- [ ] In `main.jsx`, import `@fontsource/roboto/400.css`, `500.css` and `700.css`.

**Commit:** `Install Material UI and Roboto font`

### 1.6 Create the theme (35 min)

- [ ] `src/theme/typeColors.js`: export an object with the 18 type colours (the table in `plan.md` §7).
- [ ] `src/theme/theme.js`: use `createTheme` with:
  - `palette`: primary `#CC0000`, secondary `#1D5FA8`, background `#F5F6FA` / `#FFFFFF`, and **`contrastThreshold: 4.5`**
  - `typography`: headings at weight 700; `h1` at 2 rem (responsive font sizes are optional)
  - `shape.borderRadius: 12`
  - `components`: `MuiButton` (`textTransform: 'none'`, `disableElevation`) and `MuiCard` (`defaultProps: { variant: 'outlined' }`)
- [ ] In `main.jsx`, wrap the app in `<ThemeProvider theme={theme}><CssBaseline />…</ThemeProvider>`.
- [ ] Quick check: a `<Button variant="contained">` in `App` should be red. Remove it afterwards.

**Commit:** `Add custom MUI theme with Pokédex palette`

### 1.7 Add routing with placeholder pages (35 min)

- [ ] Install the router: `npm i react-router`
- [ ] Create `src/pages/PokedexPage.jsx`, `PokemonDetailPage.jsx`, `TeamPage.jsx` and `NotFoundPage.jsx`. Each renders a `<title>` and a `<Typography variant="h1">`.
- [ ] In `main.jsx`, wrap `<App />` in `<BrowserRouter>` (imported from `'react-router'`).
- [ ] In `App.jsx`:
  ```jsx
  import { Routes, Route } from 'react-router';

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
  ```
  For this step, `AppLayout` can be a temporary `<Outlet />`. It's built properly in 1.8.
- [ ] Try `/`, `/pokemon/pikachu`, `/team` and `/nope` in the browser.

**Commit:** `Add routes with placeholder pages`

### 1.8 Build the app layout (40 min)

- [ ] `src/components/layout/AppLayout.jsx`:
  - A **skip link** (`<a href="#main-content">`, visually hidden until it has focus)
  - `<AppHeader />`
  - `<Container component="main" id="main-content" tabIndex={-1} maxWidth="lg">` containing `<Outlet />`
  - `<AppFooter />`
- [ ] `AppHeader.jsx`:
  - `AppBar position="sticky"` → `Toolbar`
  - Logo: the `CatchingPokemon` icon plus the text "Pokémon Team Builder", with the text hidden on `xs` via `sx={{ display: { xs: 'none', sm: 'block' } }}`
  - `<nav aria-label="Main">` with `<Button component={NavLink} to="/" end>Pokédex</Button>` and `<Button component={NavLink} to="/team">Team</Button>`
  - Style the active link with `'&.active'` in `sx`. `NavLink` also sets `aria-current="page"` automatically.
- [ ] `AppFooter.jsx`: "Data from PokéAPI" (link) and the trademark line.
- [ ] Press Tab once on a fresh page load: the skip link should appear first.

**Commit:** `Add app layout with header navigation and footer`

### 1.9 Not-found page (15 min)

- [ ] `NotFoundPage`: `h1` "Page not found", text that includes `useLocation().pathname`, and two buttons (`component={RouterLink}`) to `/` and `/team`.

**Commit:** `Add not-found page`

### 1.10 API layer (40 min)

- [ ] `src/api/fetchJson.js`:
  - `class HttpError extends Error`, with a `status` field
  - A module-level `const cache = new Map()`
  - `fetchJson(url)`:
    - If the URL is in the cache, return the cached **promise**. Two components asking for the same URL then share one request, which also stops StrictMode from fetching twice.
    - Otherwise call `fetch`. If `!res.ok`, throw `new HttpError(res.status, …)`.
    - If the request fails, **delete it from the cache** so Retry can try again.
- [ ] `src/utils/format.js`: `formatName('solar-power')` → `"Solar Power"`; `formatDexNumber(6)` → `"#0006"`.
- [ ] `src/api/pokeapi.js`:
  - `BASE_URL`
  - URL builders: `INDEX_URL` (`/pokemon?limit=100000`), `pokemonUrl(name)`, `typeUrl(type)`
  - `parseIdFromUrl(url)`
  - `toIndexEntries(json)`: keeps only `id < 10000`, which gives default forms
  - `toPokemonDetail(json)`: the shape in `plan.md` §5 (camelCase stats, `baseStatTotal`, m/kg, sprite fallback)
- [ ] Check in the browser that `INDEX_URL` really returns everything. If large limits were ever capped, fetch in chunks of 100 and note it in §11.

**Commit:** `Add PokéAPI client and data transforms`

### 1.11 `useFetch` and the Pokémon hooks (40 min)

- [ ] `src/hooks/useFetch.js` returns `{ data, status, error, retry }`:
  - `status` is one of `'idle' | 'loading' | 'success' | 'error'`. When `url` is `null`, it is `'idle'` and nothing is fetched.
  - Ignore late responses for an old URL by setting `let ignore = false` in the effect and `ignore = true` in the cleanup.
  - `retry()` increases an `attempt` counter, which re-runs the effect.
  - **Lint-friendly pattern:** instead of calling `setState({ status: 'loading' })` at the start of the effect, store which request a result belongs to and **derive** loading:
    ```js
    const requestKey = `${url}#${attempt}`;
    const [result, setResult] = useState({ key: null, data: null, error: null });
    const status =
      url === null ? 'idle'
      : result.key !== requestKey ? 'loading'
      : result.error ? 'error'
      : 'success';
    // In the effect: fetchJson(url).then(data => !ignore && setResult({ key: requestKey, data, error: null }))
    //                              .catch(error => !ignore && setResult({ key: requestKey, data: null, error }))
    ```
- [ ] `src/hooks/usePokemon.js`:
  - `usePokemonIndex()`: `useFetch(INDEX_URL)` plus `useMemo(() => toIndexEntries(data), [data])`
  - `usePokemon(name)`: `useFetch(name ? pokemonUrl(name) : null)` plus `toPokemonDetail`
- [ ] Temporarily show `Loaded {entries.length} Pokémon` on the Pokédex page. Open the Network tab: there should be **one** index request.

**Commit:** `Add reusable useFetch hook and Pokémon data hooks`

### 1.12 End of Day 1 (10 min)

- [ ] `npm run lint` and `npm run build` both pass.
- [ ] Tick the boxes above. If anything differed from the plan, add a row to `plan.md` §11.

**Commit:** `Update roadmap after day 1` → `git push`

---

## Day 2: Fri 4 Dec · Chapter 2: Pokédex & details (~6 h)

**Goal:** You can browse, search and open any Pokémon, with every loading, empty and error state in place.

**Definition of done:** Journeys J2 and E1–E7 in `testing.md` already behave correctly. The search tests pass.

### 2.1 `TypeChip` (20 min)

- [ ] `src/components/pokemon/TypeChip.jsx`: an MUI `Chip` with
  - `bgcolor: typeColors[type]`
  - `color: theme.palette.getContrastText(typeColors[type])` (get `theme` with `useTheme()`)
  - `label={formatName(type)}` and a `size` prop

**Commit:** `Add TypeChip component`

### 2.2 `PokemonCard` and `PokemonCardSkeleton` (40 min)

- [ ] `PokemonCard` (presentational, data comes in through props):
  - ``CardActionArea component={RouterLink} to={`/pokemon/${pokemon.name}`}``, containing:
    - The sprite: `<img alt="" width={96} height={96} loading="lazy">`, or a placeholder when `sprite` is `null`
    - The number via `formatDexNumber`
    - The name as `Typography component="h3"`
  - The type chips
  - `CardActions`, which stays empty until Day 3 (the button must **not** go inside the link)
- [ ] `PokemonCardSkeleton`: same outer size (`Skeleton variant="rounded"` for the image, and `text` lines).
- [ ] Try it with a hard-coded Pokémon object, then remove that.

**Commit:** `Add Pokémon card and skeleton components`

### 2.3 Grid and first page (40 min)

- [ ] `src/components/feedback/ErrorState.jsx`: `Alert severity="error"` with a message and a **Retry** button. Support a `compact` variant for cards.
- [ ] `PokemonGrid`: `Box component="ul"` with `display: 'grid'`, `gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)', lg: 'repeat(6, 1fr)' }`, `gap: 2`, `listStyle: 'none'`, `p: 0` and `m: 0`. Each item is `component="li"`.
- [ ] `PokemonGridItem({ name })`: `usePokemon(name)` → skeleton, compact error (with retry) or card.
- [ ] `PokedexPage`: index loading → 24 skeletons; error → `ErrorState`; success → a grid of the first 24 entries.

**Commit:** `Show first page of Pokédex from PokéAPI`

### 2.4 Pagination stored in the URL (40 min)

- [ ] `src/utils/search.js`: `paginate(items, page, pageSize)` → `{ pageItems, page, pageCount, start, end }`. Clamp the page to the range `1…pageCount`, and treat NaN as 1.
- [ ] In `PokedexPage`, read `page` with `useSearchParams()`.
- [ ] Use `<Pagination count={pageCount} page={page} onChange={…} />`. In `onChange`, update `page` while **keeping** the other params, then scroll to the top and focus the results heading (`useRef` + `tabIndex={-1}`).
- [ ] Results heading: `<Typography component="h2" variant="body2" aria-live="polite">Showing 25–48 of 1,025 Pokémon</Typography>`.
- [ ] Try `/?page=3`, `/?page=999` and `/?page=abc`.

**Commit:** `Add URL-based pagination to the Pokédex`

### 2.5 Vitest and the search helpers (30 min)

- [ ] Run `npm i -D vitest`. In `package.json`, add the scripts `"test": "vitest"` and `"test:run": "vitest run"`.
- [ ] In `src/utils/search.js`, add:
  - `normalizeQuery(text)`: trim, lower-case, remove `.` and `'`, turn spaces into `-`, strip a leading `#`
  - `matchesQuery(entry, query)`: if the query is all digits, compare it with `id`; otherwise check whether the name contains it
- [ ] `src/utils/search.test.js`: import `describe`, `it` and `expect` **from `'vitest'`** (keeps ESLint happy). Test `"  Mr. Mime "`, `"char"`, `"25"`, `"#025"`, `paginate` slices and clamping.
- [ ] Run `npm run test:run`: everything should be green.

**Commit:** `Set up Vitest and test search helpers`

### 2.6 `SearchBar` with debounce (45 min)

- [ ] `src/hooks/useDebounce.js`: `setTimeout` in an effect, with `clearTimeout` in the cleanup.
- [ ] `SearchBar` (controlled):
  - `TextField` with `label="Search Pokémon"`, `type="search"`, `helperText="Name or number, e.g. pikachu or 25"`
  - `slotProps={{ input: { startAdornment: <SearchIcon/>, endAdornment: value && <IconButton aria-label="Clear search">… } }, htmlInput: { maxLength: 30 } }}`
  - If the text has invalid characters: set `error` and show the helper text from `plan.md` §5, and **don't** filter
- [ ] In `PokedexPage`:
  - Local `query` state starts from `?q=`
  - The debounced value updates the URL with `setSearchParams({ q, page: '1' }, { replace: true })` (remove `q` when it is empty)
  - Then filter the index with `matchesQuery`, then `paginate`

**Commit:** `Add debounced search by name or number`

### 2.7 Empty state (15 min)

- [ ] `src/components/feedback/EmptyState.jsx` takes an icon, `title`, `message` and an optional `action`.
- [ ] No search results → `EmptyState` saying `No Pokémon match "xyz"`, with a **Clear search** button.

**Commit:** `Add empty state for searches with no results`

### 2.8 Detail page: data and states (40 min)

- [ ] `PokemonDetailPage`: `const { name } = useParams()` → `usePokemon(name.toLowerCase())`.
- [ ] Handle each state:
  - **Loading:** a skeleton layout
  - **`error.status === 404`:** an `EmptyState` saying "We couldn't find a Pokémon called …" with a button back to the Pokédex
  - **Any other error:** `ErrorState` with Retry
- [ ] Success: a Back button, then the `h1` name, number and type chips, plus `<title>{displayName} · Pokémon Team Builder</title>`.
- [ ] Back button: if `location.key !== 'default'`, call `navigate(-1)`, which keeps your search and page. Otherwise navigate to `/`.

**Commit:** `Add Pokémon detail page with loading and error states`

### 2.9 Detail page: content (45 min)

- [ ] Two-column `Grid` (`size={{ xs: 12, md: 5 }}` and `size={{ xs: 12, md: 7 }}`).
- [ ] Artwork `<img>` with `alt="Official artwork of Charizard"` and `max-width: 100%`.
- [ ] **Profile** (`h2`): height and weight, plus abilities as a list with a "Hidden" chip on the hidden ability.
- [ ] `StatBar` component: label, number, and ``<LinearProgress variant="determinate" value={(value / 255) * 100} aria-label={label} aria-valuetext={`${value} out of 255`} />``.
- [ ] **Base stats** (`h2`): six `StatBar`s plus the total.

**Commit:** `Show artwork, profile and base stats on detail page`

### 2.10 Responsive check (20 min)

- [ ] In DevTools device mode, check 360, 768 and 1280 px on the Pokédex and detail pages.
- [ ] Fix any overflow: long names wrap, images keep their ratio, and there is no horizontal scroll.

**Commit:** `Improve Pokédex and detail layout on small screens`

### 2.11 End of Day 2 (10 min)

- [ ] `npm run lint`, `npm run test:run` and `npm run build` all pass. Tick the boxes.

**Commit:** `Update roadmap after day 2` → `git push`

---

## Day 3: Sat 5 Dec · Chapter 3: Team (~7 h)

**Goal:** The main journey (J1) works end to end, including persistence and the summary.

**Definition of done:** J1, E8–E14 and E16 in `testing.md` behave correctly. The reducer, validation and summary tests pass.

### 3.1 Team reducer (30 min)

- [ ] `src/context/teamReducer.js`:
  - `MAX_TEAM_SIZE = 6`, `TEAM_STORAGE_KEY = 'pokemon-team-builder:team'`, `initialTeam = { name: 'My Team', members: [] }`
  - Action constants: `ADD_MEMBER`, `REMOVE_MEMBER`, `SET_NICKNAME`, `RENAME_TEAM`, `CLEAR_TEAM`
  - `toTeamMember(pokemonDetail)`: the snapshot from `plan.md` §5, with `nickname: ''`
  - `teamReducer(state, action)`, always returning **new** objects and arrays:
    ```js
    case ADD_MEMBER: {
      const exists = state.members.some((m) => m.id === action.member.id);
      if (exists || state.members.length >= MAX_TEAM_SIZE) return state;   // rule enforced here
      return { ...state, members: [...state.members, action.member] };
    }
    // REMOVE_MEMBER → filter · SET_NICKNAME → map + trim · RENAME_TEAM → spread + trim
    // CLEAR_TEAM → members: [] (keeps the name) · default → return state
    ```

**Commit:** `Add team reducer with six-member limit`

### 3.2 Reducer tests (25 min)

- [ ] `src/context/teamReducer.test.js`: add, duplicate, 7th member, remove, nickname (trimmed), rename, clear, unknown action.
- [ ] **Immutability:** run the reducer on an `Object.freeze`'d state and members array, and check that the result `!==` the input.

**Commit:** `Test team reducer rules and immutability`

### 3.3 Validation and storage helpers (35 min)

- [ ] `src/utils/validation.js`:
  - `validateTeamName(value)` and `validateNickname(value)` return an error message, or `''` when valid (rules in `plan.md` §5)
  - `isValidTeam(value)` checks the shape
- [ ] `src/utils/storage.js`:
  - `readJSON(key, fallback, validate)`: wrapped in `try/catch`; returns `fallback` if the value is missing, the JSON is broken or `validate` fails
  - `writeJSON(key, value)`: also wrapped in `try/catch` (storage can be full or blocked)
- [ ] `src/utils/validation.test.js`.

**Commit:** `Add validation and safe storage helpers with tests`

### 3.4 Persisted reducer hook and team context (40 min)

- [ ] `src/hooks/useLocalStorageReducer.js`:
  - `useReducer(reducer, initialState, () => readJSON(key, initialState, validate))` (lazy initialisation)
  - `useEffect(() => writeJSON(key, state), [key, state])`
- [ ] `src/context/TeamContext.js`: `export const TeamContext = createContext(null);`
- [ ] `src/context/TeamProvider.jsx`:
  - Use the hook above
  - Build the value with `useMemo`: `team`, `isFull`, `isInTeam(id)`, `addMember(pokemon)`, `removeMember(id)`, `setNickname(id, nickname)`, `renameTeam(name)`, `clearTeam()`
- [ ] `src/hooks/useTeam.js`: `useContext`, and throw an error if it's used outside the provider.
- [ ] In `main.jsx`, wrap `<App />` in `<TeamProvider>`, inside `BrowserRouter`.
- [ ] Check: add a member with a temporary button, reload, and look in DevTools → Application → Local Storage.

**Commit:** `Add team context persisted to localStorage`

### 3.5 Team toggle button and feedback (40 min)

- [ ] `src/components/feedback/FeedbackSnackbar.jsx`: `Snackbar` + `Alert`, with `autoHideDuration={3000}`.
- [ ] `src/components/team/TeamToggleButton.jsx`, with three states:
  - **In team:** "Remove", outlined, with `aria-label="Remove Charizard from team"`
  - **Team full:** disabled, "Team full"
  - **Otherwise:** "Add", contained, with `aria-label="Add Charizard to team"`
  - It calls `onChange("Charizard added to your team (3/6)")`.
- [ ] Put it in `PokemonCard`'s `CardActions` (pass `onTeamChange` down through the grid) and on the detail page.
- [ ] Each page keeps one snackbar state. On the Pokédex, show an info `Alert` when the team is full.

**Commit:** `Add team buttons to cards and detail page`

### 3.6 Team count in the header (10 min)

- [ ] Make the Team nav label read "Team 2/6", with `aria-label="Team, 2 of 6 members"`.

**Commit:** `Show team size in the navigation`

### 3.7 Team page layout (45 min)

- [ ] `TeamPage`:
  - `h1` "My team"
  - **Members (n/6)** `h2`
  - A grid of `TeamMemberCard`s:
    - Sprite, the nickname or species name, and the species name in small text when there is a nickname
    - Type chips, a link to the detail page
    - `IconButton`s for edit and remove, each with an `aria-label`
  - `EmptySlotCard`s for the remaining slots, linking to the Pokédex
- [ ] When there are 0 members, show an `EmptyState` ("Your team is empty" + **Browse the Pokédex**) and hide the summary.
- [ ] On `md` and up, use two columns: members `size={{ xs: 12, md: 7 }}` and a summary placeholder `size={{ xs: 12, md: 5 }}`.

**Commit:** `Build team page with member slots`

### 3.8 Team name form (35 min)

- [ ] `TeamNameForm({ initialName, onSave })`:
  - A controlled `value`, plus a `touched` state
  - Validate on blur and on submit, and show the error with `error` + `helperText`
  - On an invalid submit, focus the field (`inputRef`)
  - On a valid submit, call `onSave(trimmed)` and show the snackbar "Team name saved"
- [ ] Use `key={team.name}` on the form so it resets when the stored name changes.

**Commit:** `Add team name form with validation`

### 3.9 Nickname dialog (35 min)

- [ ] `NicknameDialog({ open, member, onSave, onClose })`:
  - `Dialog` with `slotProps={{ paper: { component: 'form', onSubmit } }}`
  - `TextField` with `autoFocus`, `label="Nickname"`, and `helperText="Up to 12 characters. Leave empty to use Charizard."`
  - Validation, plus Cancel and Save buttons
  - On save, dispatch `SET_NICKNAME` and show the snackbar
- [ ] Member cards show the nickname, with the species name underneath.

**Commit:** `Add nickname editing for team members`

### 3.10 Clear the team with confirmation (20 min)

- [ ] `ConfirmDialog` (generic).
- [ ] The **Clear team** button opens it: "Remove all 6 Pokémon from Kanto Classics? This can't be undone." **Cancel** keeps the team; **Clear team** empties it.

**Commit:** `Add confirmation before clearing the team`

### 3.11 Bundled type chart (30 min)

- [ ] Create `src/data/typeChart.json` (format in `plan.md` §5) for the 18 types.
  - Source: `https://pokeapi.co/api/v2/type/{name}` → `damage_relations.double_damage_to` (2), `half_damage_to` (0.5), `no_damage_to` (0)
- [ ] Spot-check: Electric → Ground = 0, Fire → Grass = 2, Water → Fire = 2, Normal → Ghost = 0, Dragon → Fairy = 0, Fighting → Ghost = 0.

**Commit:** `Add bundled type effectiveness chart`

### 3.12 Summary calculations and tests (45 min)

- [ ] `src/utils/teamSummary.js` (pure functions):
  - `getTypeCounts(members)`, `getSharedTypes(members)` (count ≥ 2)
  - `getStatTotals(members)` + `baseStatTotal`
  - `getDefensiveMultiplier(attackType, defenderTypes)`: the **product** of the chart values (missing = 1)
  - `getWeaknesses(members)`: for each attacking type, count members with a multiplier > 1 (weak) and < 1 (resist, including 0). Keep the types with `weakCount >= 2` and `weakCount > resistCount`, sorted by `weakCount` (highest first), then by name.
  - `getCoverage(members)`: every defending type that any member's own type hits for 2×, sorted
  - `buildTeamSummary(members)`: combines all of the above
- [ ] `src/utils/teamSummary.test.js`: Charizard + Gyarados should give **exactly** the example in `plan.md` §5. Also test Rock → Charizard = 4, Normal → Gengar = 0, and an empty team.

**Commit:** `Add team summary calculations with tests`

### 3.13 `TeamSummary` component (40 min)

- [ ] Sections, each with an `h3`:
  - **Types in team:** chips with counts
  - **Shared types**
  - **Weak to:** chips with "×2" counts, or "No shared weaknesses"
  - **Hits super-effectively:** coverage chips
  - **Stat totals:** an MUI `Table` with a `<caption>`, six rows, the total and the average per member
- [ ] Make sure it updates immediately when you add, remove or nickname a member.

**Commit:** `Show team summary on the team page`

### 3.14 End of Day 3 (10 min)

- [ ] Run J1 from `testing.md` once, quickly.
- [ ] `npm run lint`, `npm run test:run` and `npm run build` all pass. Tick the boxes.

**Commit:** `Update roadmap after day 3` → `git push`

---

## Day 4: Sun 6 Dec · Chapter 4: Extras, quality & docs (~6.5 h)

**Goal:** The app is polished, tested and documented, and the repository is ready to submit **tonight**.

**Timebox rule for the extras:** 2 hours maximum, in this order. If one fails for more than 15 minutes, run `git restore .`, skip it, and note it in §11.

### 4.1 Type filter (S1, 60 min)

- [ ] `TypeFilter`: `TextField select label="Type"` with "All types" plus the 18 types (use `Object.keys(typeChart)`, sorted).
- [ ] The value is stored as `?type=`. Changing it resets `page` to 1, and it works together with search.
- [ ] `useFetch(type ? typeUrl(type) : null)` → build a `Set` of names (id < 10000) → filter the entries. Handle the loading and error states.

**Commit:** `Add type filter to the Pokédex`

### 4.2 Shiny toggle (S2, 20 min)

- [ ] On the detail page, add `ToggleButtonGroup exclusive aria-label="Artwork style"` with **Normal** and **Shiny**. The `alt` text changes with it. Hide the toggle if there is no shiny artwork.

**Commit:** `Add shiny artwork toggle to detail page`

### 4.3 Dark mode (S3, 40 min)

- [ ] In the theme, define `colorSchemes: { light: { palette: … }, dark: { palette: … } }` (dark background `#121418`, paper `#1C1F26`).
- [ ] In the header, add an `IconButton` that uses MUI's `useColorScheme()` (`mode`, `setMode`), with `aria-label="Switch to dark mode"` or "…light mode".
  - MUI remembers the choice in `localStorage` by itself. Check the "Dark mode" page of the MUI docs for v9 details.
- [ ] Check the contrast in dark mode (text, chips and links).

**Commit:** `Add dark mode toggle`

### 4.4 Accessibility pass (40 min)

Work through the checklist in `plan.md` §8:

- [ ] Complete J1 with the **keyboard only**: Tab, Shift+Tab, Enter, Space, Esc, arrows in the select.
- [ ] Headings: one `h1` per page and no skipped levels. Check with Lighthouse or the "HeadingsMap" extension.
- [ ] Every icon button has an `aria-label`, every image has the right `alt`, and every page has its own `<title>`.
- [ ] Run Lighthouse → Accessibility on `/`, `/pokemon/charizard`, `/team` and `/nope`, aiming for ≥ 95. Fix what it reports and record the scores in `testing.md`.

**Commit:** `Improve accessibility of labels and focus handling` (rename it to match what you actually fixed)

### 4.5 Responsive pass (25 min)

- [ ] Check 360, 390, 768, 1024 and 1280 px, plus **200 % zoom**. Look for horizontal scrolling, a stat table that's too wide, cramped header links and touch targets under 44 px.

**Commit:** `Polish responsive layout`

### 4.6 Edge cases (30 min)

- [ ] Invalid `?page=` and `?type=` values.
- [ ] Corrupted `localStorage`: in DevTools, edit the value to `{oops` and reload.
- [ ] A missing sprite shows the placeholder.
- [ ] Offline mode (DevTools → Network → Offline) shows errors, and Retry works once you're back online.
- [ ] **No console errors or warnings.**

**Commit:** `Handle invalid URL values and missing sprites` (adjust the message to the fixes you made)

### 4.7 Manual test run (40 min)

- [ ] Run everything in `docs/testing.md` against the **production build**: `npm run build && npm run preview`.
- [ ] Fill in the results. Fix any failures with separate `Fix …` commits, then re-test.

**Commit:** `Record manual test results`

### 4.8 README (40 min)

- [ ] Fill in every `<!-- TODO -->` in `README.md`: features, scripts, data source, structure, known limitations, screenshots.

**Commit:** `Write README with setup, features and limitations`

### 4.9 Screenshots and completion evidence (40 min)

- [ ] Take the screenshots listed in `plan.md` §12. Use DevTools device mode → ⋮ → "Capture screenshot".
- [ ] Compress them (for example at squoosh.app) and save them in `docs/screenshots/`.
- [ ] In `plan.md`:
  - Add any final rows to **§11 Changes during development**
  - Fill in **§12**: turn the paths into image links, complete the plan-vs-final table, and write the 3–5 sentence summary

**Commit:** `Add screenshots and completion evidence`

### 4.10 Final repository check (25 min)

- [ ] Remove unused files, imports and stray `console.log`s.
- [ ] `npm run lint`, `npm run test:run` and `npm run build` all pass.
- [ ] **Fresh clone test:**
  ```bash
  cd /tmp   # or any other folder
  git clone https://github.com/<your-username>/pokemon-team-builder.git check
  cd check && npm install && npm run dev
  ```
  Click through all four routes.
- [ ] On GitHub, check that there is no `node_modules`, `dist`, `.env` or unrelated files; that the README renders with its screenshots; and that `main` has everything.

**Commit:** `Final cleanup before submission` (only if something changed)

### 4.11 Explain-it prep (20 min)

Practise explaining each item below out loud in 1–2 minutes, with the file open (see the [checklist](#explain-it-checklist)).

### 4.12 Close the day

- [ ] Tick the remaining boxes.

**Commit:** `Update roadmap after day 4` → `git push`

---

## Monday 7 Dec (morning): submit (15–30 min)

- [ ] **No new features.** Only fix a real bug if you find one, with a clear `Fix …` commit.
- [ ] Look at the repository page one last time, then submit the repository URL as your course requires.

---

## If you fall behind: cut list

Cut from the top. Never cut the bottom block.

1. S3 dark mode
2. S2 shiny toggle
3. S1 type filter
4. The "Hits super-effectively" coverage section (keep types, shared types, weaknesses and stat totals)
5. Per-card Retry (keep the page-level `ErrorState` instead)
6. Focus moving to the results heading on page change (keep the scroll to top)

**Never cut:** loading, empty and error states · accessibility labels · validation · README · `plan.md` §11–12 · screenshots · lint, test and build passing · the fresh-clone check.

---

## Explain-it checklist

Be ready to explain these, pointing at your own code:

1. **How a card gets its data:** `PokemonGridItem` → `usePokemon` → `useFetch` → `fetchJson`'s promise cache → transform. Why only the visible page is fetched.
2. **Why the name index is loaded once:** partial search and page numbers from one small request, while details stay per card.
3. **The reducer:** each action, how the six-member and duplicate rules are enforced there, and why state is never mutated (spread, `filter`, `map`).
4. **Context:** why the team is global (the header, cards, detail page and team page all use it) but search and page live in the URL.
5. **Persistence:** lazy initialisation from `localStorage`, validation of stored data, and saving in an effect.
6. **The search and pagination flow:** controlled input → debounce → URL params → filter → `paginate`, including clamping a bad `?page=`.
7. **Form validation:** controlled values, `touched`, `helperText` / `aria-invalid`, focusing the first invalid field.
8. **Team summary maths:** why multipliers are multiplied for dual types, and how immunities count as resistances.
9. **Accessibility choices:** skip link, no nested interactive elements, `alt=""` on card sprites, `aria-live` results count, contrast threshold.
10. **What you'd do next**, and the known limitations.

---

## Progress overview

| Day | Chapter | Steps | Done |
|---|---|---|---|
| Thu 3 Dec | 1 · Foundations | 1.1–1.12 | ☐ |
| Fri 4 Dec | 2 · Pokédex & details | 2.1–2.11 | ☐ |
| Sat 5 Dec | 3 · Team | 3.1–3.14 | ☐ |
| Sun 6 Dec | 4 · Extras, quality & docs | 4.1–4.12 | ☐ |
| Mon 7 Dec | Submit | — | ☐ |
