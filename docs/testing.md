# Test run sheet

> The testing strategy is in [`plan.md` §9](plan.md#9-testing-plan). This file is the **run sheet**: run it on Day 4 (step 4.7) and record the results here.
> Run the manual tests against the **production build** (`npm run build && npm run preview`), and also check the dev console for warnings.

**Tested on:** Sun 6 Dec 2026 · **Commit:** `d230d35` (production build, `vite preview`), plus the fixes in section 6; everything re-run after the code review fixes
**Browsers:** Firefox 161 (headless, driven by a script over WebDriver BiDi: every check below printed Pass or Fail from what the page actually showed) · Chrome for Testing 158 (Lighthouse) · **Mobile check:** 320, 360 and 390 px wide (the app in a frame of that width), plus 512 and 640 px for 200 % zoom

A headless browser has no real window focus, so three things can't be seen there: the focus ring, Enter/Space clicking a button, and focus returning after a dialog closes. They were checked by hand with a real keyboard (see J3).

Result key: **Pass** · **Fail** (describe it, fix it, re-test, then write "Pass after fix `abc1234`")

---

## 1. Automated tests (Vitest)

Command: `npm run test:run`

| File | What it covers | Tests | Result |
|---|---|---|---|
| `src/utils/search.test.js` | `normalizeQuery`, `matchesQuery`, `paginate`, clamping, `searchError` messages | 33 | Pass |
| `src/context/teamReducer.test.js` | add, duplicate, 7th member, remove, nickname, rename, clear, immutability | 17 | Pass |
| `src/utils/validation.test.js` | team name, nickname, `isValidTeam` (including unknown types) | 41 | Pass |
| `src/utils/teamSummary.test.js` | type counts, shared types, totals, 4× weakness, immunity, coverage, empty team | 17 | Pass |
| `src/utils/format.test.js` | names, numbers, height, weight, dex numbers, member names | 6 | Pass |
| `src/utils/storage.test.js` | `readJSON`/`writeJSON`: missing, broken JSON, rejected, blocked and full storage | 7 | Pass |
| `src/data/typeChart.test.js` | 18 types, only 2/½/0, official totals, spot checks | 12 | Pass |
| `src/api/pokeapi.test.js` | `parseIdFromUrl`, `toTypeMemberNames` (default forms only) | 3 | Pass |
| `src/api/fetchJson.test.js` | one request per URL, only the transformed data cached, failures and error statuses not cached | 4 | Pass |
| **Total** | 9 files | **140** | **Pass** |

---

## 2. User journeys

| ID | Journey | Steps | Expected | Result | Notes |
|---|---|---|---|---|---|
| J1 | **Build a team end to end** | 1. DevTools → Application → Local Storage → clear. 2. Open `/`. 3. Search `char`. 4. Open Charizard. 5. **Add to team**. 6. Go back and add 5 more from the cards. 7. Try to add a 7th. 8. Open **Team**. 9. Name the team "Kanto Classics". 10. Nickname Charizard "Blaze". 11. Remove one member. 12. Reload. | The URL shows `?q=char`. A snackbar appears after each add, and the header count goes up to 6/6. At 6, the add buttons say "Team full". The team page shows 6 members and the summary. The name and nickname save with confirmation. After removing a member, the slot is empty and the summary updates. After reloading, the team, name and nicknames are unchanged. | Pass | Every step checked on the production build: `?q=char`; snackbars "… (1/6)" to "(6/6)" and the header count; the 7th is "Team full"; 6 members + summary; name and nickname saved with a snackbar; removing Charjabug leaves "Slot 6 · empty" and the totals drop from 2,212 to 1,812; all kept after reload. |
| J2 | **Find by number** | Search `25`, then `#025`. | Only Pikachu is shown both times. | Pass | `25` and `#025` each show only Pikachu. |
| J3 | **Keyboard only** | Repeat J1 using only Tab, Shift+Tab, Enter, Space, Esc and the arrow keys. | Everything is reachable. Focus is always visible. The skip link works. Dialogs trap focus and return it when closed. Esc closes dialogs. There are no keyboard traps. | Pass | Real Tab/Shift+Tab, typing and Esc: every control reachable; after a page change focus moves to `<main>`; Add moves focus to Remove; Remove moves it to the "Members" heading; Tab stays inside open dialogs; Esc closes them; Clear team opens on **Keep team**; the select works with arrows and letters. **Checked by hand with a real keyboard:** the focus ring is visible on every Tab stop; Enter and Space work on the Add button; after the nickname dialog closes, focus returns to **Nickname**. |
| J4 | **Mobile (360 px)** | Repeat J1 in device mode at 360 × 800. | 2-column grid, no horizontal scrolling, every button tappable (≥ 44 px), and the team summary readable below the members. | Pass after fix `e198814` | At 360 px: 2-column grids, no sideways scrolling, the phones' "Add"/"Full" labels, and the stacked "Stat / Team total" summary table. The ✕ Clear search button was 34 × 34 px: fixed to 44 × 44. Also checked at 320 px (400 % zoom) in step 4.5. |

---

## 3. Edge cases

| ID | Case | Steps | Expected | Result | Notes |
|---|---|---|---|---|---|
| E1 | No search results | Search `zzzz`. | An empty state saying "No Pokémon match "zzzz"" with **Clear search**. Clearing shows the full list again. | Pass | Empty state "No Pokémon match "zzzz"" with **Clear search**; clearing shows all 1,025. |
| E2 | Messy input | Search `  MR. MIME `. | Mr. Mime is found. | Pass | Only Mr Mime. |
| E3 | Invalid characters | Search `pika$`. | An error message under the field. The list is not filtered by the invalid text and nothing crashes. | Pass | Error under the field (`aria-invalid`), the URL and list unchanged. A hand-typed `?q=pika$` is ignored too (fixed in 4.6). |
| E4 | Bad page numbers | Open `/?page=999`, `/?page=abc` and `/?page=-2`. | The Pokédex shows a valid page (clamped or page 1). No crash. | Pass | `999` → last page (86); `abc`, `-2`, `0`, `1.5` → page 1. |
| E5 | Unknown Pokémon | Open `/pokemon/notapokemon`. | "We couldn't find a Pokémon called "notapokemon"." with a link back. | Pass | Heading as expected, with **Back to Pokédex**. |
| E6 | Unknown route | Open `/this/does/not/exist`. | The 404 page with links to the Pokédex and the team. | Pass | 404 page with **Go to Pokédex** and **View team**. |
| E7 | Offline + Retry | DevTools → Network → **Offline**, then reload `/` with an empty cache (or go to a new page). Switch back online and press **Retry**. | An error message with Retry while offline. Retry loads the data once online. | Pass | Simulated by failing the request once: "Connection problem" with Retry on the Pokédex and on a detail page; Retry loads the data. |
| E8 | Seventh member | With 6 members, try to add another from a card and from a detail page. | Impossible. The buttons show "Team full" and an info message explains why. | Pass | From a card and from a detail page: disabled "Team full" plus "Your team is full (6/6)…". |
| E9 | Duplicate | Add Pikachu, then look at its card again. | The button now says **Remove**, so Pikachu can't be added twice. | Pass | After adding Pikachu, its card says **Remove**. |
| E10 | Team name validation | Try `""`, `"ab"`, a 25-character name and `"Team<script>"`, then `"Kanto Classics"`. | The right error for each invalid value, with `aria-invalid` set and focus on the field after submit. The valid name saves with a snackbar. | Pass | Each message as in plan.md §5, `aria-invalid="true"`, focus on the field; "Kanto Classics" saves with "Team name saved". |
| E11 | Nickname validation | Enter 13 characters, then 12, then an empty value. | 13 shows an error. 12 saves. Empty saves and the card shows the species name. | Pass | 13 → "Nicknames can be at most 12 characters."; 12 saves; empty saves and the card shows "Charizard". |
| E12 | Persistence | Add 3 members, then close and reopen the tab. | Same team, name and nicknames. | Pass | Reload: same name, 5 members, "Blaze (Charizard)". |
| E13 | Corrupted storage | In DevTools → Application, edit the `pokemon-team-builder:team` value to `{oops`, then reload. | The app loads with an empty team. No crash and no console error. | Pass | Empty team, no crash, no console error; storage rewritten as the empty team. |
| E14 | Clear team | **Clear team** → **Cancel**, then **Clear team** → confirm. | Cancel keeps the team. Confirming empties it and shows the empty state. The team name is kept. | Pass | **Keep team** keeps all 5; **Clear team** empties it, shows the empty state, and keeps "Kanto Classics". |
| E15 | Missing image | Find a Pokémon with no sprite, or temporarily break a sprite URL in DevTools. | A placeholder with the alt text "No image available". | Pass | All image requests failed on purpose: 12/12 cards and the detail page show the "No image available" placeholder (fixed in 4.6; only the artwork failing → the sprite is shown). |
| E16 | Header count | Remove a member from the detail page. | The header count updates immediately. | Pass | Remove on `/pokemon/charcadet`: the header shows 4/6 at once. |
| E17 | Console | Do J1 with the console open (dev and preview). | No errors or warnings. | Pass | 0 errors and 0 warnings through J1 on the dev server and on the production build (the only console errors in the offline tests are Firefox reporting the requests failed on purpose). |
| E18 | Type filter (S1) | Choose **Fire**, then search `char`, then go to page 2. | Only Fire types are shown, combined with the search. The page resets when the filter changes. The URL holds `?type=fire`. | Pass | Fire → page 2 → search `char`: `?type=fire&q=char` (page reset), 5 results, all Fire. A new type also resets the page. |
| E19 | Shiny toggle (S2) | Toggle **Shiny** on Charizard. | The artwork and its alt text change. | Pass | Shiny artwork shown, alt "Shiny official artwork of Charizard". |
| E20 | Dark mode (S3) | Toggle dark mode, then reload. | Readable text and chips, and the mode is remembered after reload. | Pass | Night mode kept after reload (`class="dark"`); contrast checked on every text element in both modes (step 4.3). |
| E21 | Two tabs | Open the app in two tabs. Add a Pokémon in one, then change the team in the other. | Both tabs show the same team, and nothing is lost. | Pass | Simulated in one tab (a storage write plus the `storage` event the browser sends to the other tabs): the team and header update at once; removing a member afterwards keeps the other tab's Pikachu; clearing storage empties the team; other keys are ignored. |
| E22 | A page's file can't load | Block the Team page's JavaScript file (DevTools → Network → Block request URL), then open Team. | An error with Retry in the page area; the header still works. | Pass | "Something went wrong" + Retry (a reload); **Pokédex** in the header then works. Normally the other pages' files are already downloaded 2 s after the app starts, so pages also open offline. |
| E23 | Unknown type in the saved team | Edit the saved team so a member has `"types": ["shadow"]`, then reload `/team`. | The empty team, no crash. | Pass | Before the fix, the team summary threw and the page crashed. |
| E24 | Shiny artwork fails to load | Block the shiny picture, then press **Shiny**. | The "No image" placeholder with Shiny still selected; **Normal** shows the artwork again. | Pass | Before the fix, the normal-coloured sprite appeared as if it were shiny. |
| E25 | Skip link on a detail page | From Fire, page 2, open a Pokémon, use the skip link, then **Back to Pokédex**. | Focus moves to the page content; Back returns to Fire, page 2. | Pass | The URL no longer gets `#main-content`, which lost the page's navigation state. |
| E26 | `?q=` over 30 characters | Open `/?q=` with 32 letters. | "Search can be at most 30 characters." and the full list. | Pass | It used to show the invalid-characters message. |

---

## 4. Lighthouse (Chrome DevTools → Lighthouse, Incognito, preview build)

**Run on:** 6 Dec, Lighthouse 13.7 (command line) in Chrome for Testing 158 (headless), against the production build (`npm run build` + `vite preview`), Lighthouse's default mobile emulation (slow 4G, 4× slower CPU). Commit `2e281b5`. For `/team`, a two-member team was saved in the browser first.

| Page | Accessibility | Best practices | Performance (info only) | Notes |
|---|---|---|---|---|
| `/` | 100 | 100 | 84 | SEO 92: no `robots.txt`. Total Blocking Time 670 ms (one 664 kB JS bundle). |
| `/pokemon/charizard` | 100 | 100 | 78 | SEO 92 (`robots.txt`). The artwork is the largest paint, at 3.5 s; Total Blocking Time 480 ms. |
| `/team` (with members) | 100 | 100 | 84 | SEO 92 (`robots.txt`). |
| `/nope` | 100 | 100 | 91 | SEO 91 (`robots.txt`). |

**After code splitting** (step 4.10, averages of two runs): Performance on `/` 86 → 88 and on `/pokemon/charizard` 80 → 82, with 50–90 ms less blocking; the detail page's largest paint (the artwork image, 3.5 s) is unchanged.

**After the code review fixes** (averages of two runs): `/` Performance 86 with 446 ms blocking, `/pokemon/charizard` 81 with 424 ms; within run-to-run variation of the numbers above. Accessibility and Best Practices still 100.

**SEO** was 91–92 on every page because there was no `robots.txt` (the server answered with `index.html`). After adding `public/robots.txt` (step 4.6): **SEO 100** on all four pages, Accessibility still 100.

Also checked with axe-core 4.14 (the engine behind Lighthouse's accessibility audits) in Firefox: no violations on 10 page states (including both dialogs, an empty search and an empty team), in day and night mode.

---

## 5. Final repository check

Checked on 6 Dec at commit `bebcbc7` (after the code review fixes; first done at `62c06ab`), with Node 26.13 and npm 12.2.

| Check | Result |
|---|---|
| `npm run lint` passes | **Pass** (in the project, in the fresh clone, and at each of the 8 fix commits) |
| `npm run test:run` passes | **Pass**: 140/140 tests in 9 files |
| `npm run build` passes | **Pass**, with no size warning since code splitting (largest file 459 kB, 156 kB compressed) |
| Fresh clone → `npm install` → `npm run dev` works | **Pass**: cloned from GitHub into an empty folder; `npm install` (274 packages), lint, tests and build all passed there; with `npm run dev`, all four routes worked when clicked through (Pokédex → card → Add → Team → unknown address → Go to Pokédex) and when opened directly, with 0 console warnings. (The first attempt failed its opening check because the test script looked at the page while it was still reloading; two re-runs passed every step.) |
| No `node_modules`, `dist`, `.env` or unrelated files on GitHub | **Pass**: 113 tracked files, none of those (they're in `.gitignore`) |
| README matches the submitted app | **Pass**: features, scripts, data source, structure, accessibility scores and limitations checked against the app; the screenshot shows on GitHub |

---

## 6. Bugs found and fixed

| Date | Bug | Fix (commit) |
|---|---|---|
| 5 Dec | Saving the team name rebuilt the form (`key`), dropping keyboard focus to the page. | Reset by adjusting state while rendering (`4a14321`) |
| 6 Dec | Night mode: red "Remove" / "Clear team" text was 2.27 : 1 on the navy buttons. | The night error red, 4.09 : 1 (`b586c5b`) |
| 6 Dec | Card links named "Bulbasaur #0001" contained all the stats (axe: label-content-name-mismatch); screen readers couldn't read the stats. | Stretched-link cards (`0a0bc0a`) |
| 6 Dec | The header's Team link ("TEAM 2/6") was named "Team, 2 of 6 members" (WCAG 2.5.3). | Name built from its text (`0a0bc0a`) |
| 6 Dec | After a page change, focus fell back to `<body>`. | Focus moves to `<main>` (`0a0bc0a`) |
| 6 Dec | At 320 px the header was too wide and the hidden skip link made the page scroll sideways. | 24 px header text below 360 px; the skip link wraps (`2e281b5`) |
| 6 Dec | The brand link was 36 px tall; `visuallyHidden` used `width: 1` (100 % in `sx`). | 52 px brand; `'1px'` sizes (`2e281b5`) |
| 6 Dec | An image that failed to load left an empty picture; a hand-typed `?q=pika$` filtered the list; `?type=FIRE` was ignored; no `robots.txt`. | Placeholder / sprite fallback, invalid `?q=` ignored, type in any case, `robots.txt` (`d230d35`) |
| 6 Dec | The ✕ Clear search button was 34 × 34 px on phones (found in J4). | 44 × 44 (`e198814`) |
| 6 Dec | **Found by a code review of `src/` after the test run:** | |
| 6 Dec | A page's file failing to download (e.g. offline) left the whole app blank, since code splitting (4.10) and with no error boundary. | An error boundary around the pages, and the other pages' files downloaded in the background (`f8f8abc`) |
| 6 Dec | React Router 8 applies URL changes as interruptible "transitions": a letter typed just after a pause could vanish from the search box, and "Loading page…" never played when navigating. | `useTransitions={false}` (`3073480`) |
| 6 Dec | Two open tabs overwrote each other's team (each saved its own old copy). | Tabs follow the `storage` event (`1c560ba`) |
| 6 Dec | A saved member with an unknown type (e.g. `"shadow"`) passed validation and crashed the Team page. | Only the 18 types accepted (`bd6986e`) |
| 6 Dec | The full PokéAPI answers (300–700 KB each) were cached for the session, so memory grew while browsing. | Only the transformed data is cached (`25aeea2`) |
| 6 Dec | The skip link added `#main-content` to the URL, so **Back to Pokédex** lost the search and page. | Focus moves without changing the URL (`30b39e5`) |
| 6 Dec | A shiny picture that failed to load fell back to the normal-coloured sprite, with Shiny still selected. | The placeholder instead (`a71e5ed`) |
| 6 Dec | A `?q=` over 30 characters showed the "invalid characters" message. | Its own message (`bebcbc7`) |
