# Test run sheet

> The testing strategy is in [`plan.md` §9](plan.md#9-testing-plan). This file is the **run sheet**: run it on Day 4 (step 4.7) and record the results here.
> Run the manual tests against the **production build** (`npm run build && npm run preview`), and also check the dev console for warnings.

**Tested on:** *(date)* · **Commit:** *(short hash)*
**Browsers:** *(e.g. Chrome 1xx, Firefox 1xx)* · **Mobile check:** DevTools device mode at 360 × 800 and 390 × 844 *(+ a real phone if available)*

Result key: **Pass** · **Fail** (describe it, fix it, re-test, then write "Pass after fix `abc1234`")

---

## 1. Automated tests (Vitest)

Command: `npm run test:run`

| File | What it covers | Tests | Result |
|---|---|---|---|
| `src/utils/search.test.js` | `normalizeQuery`, `matchesQuery`, `paginate`, clamping | | |
| `src/context/teamReducer.test.js` | add, duplicate, 7th member, remove, nickname, rename, clear, immutability | | |
| `src/utils/validation.test.js` | team name, nickname, `isValidTeam` | | |
| `src/utils/teamSummary.test.js` | type counts, shared types, totals, 4× weakness, immunity, coverage, empty team | | |
| `src/utils/format.test.js` | names, numbers, height, weight, dex numbers, member names | | |
| `src/utils/storage.test.js` | `readJSON`/`writeJSON`: missing, broken JSON, rejected, blocked and full storage | | |
| `src/data/typeChart.test.js` | 18 types, only 2/½/0, official totals, spot checks | | |
| **Total** | | | |

---

## 2. User journeys

| ID | Journey | Steps | Expected | Result | Notes |
|---|---|---|---|---|---|
| J1 | **Build a team end to end** | 1. DevTools → Application → Local Storage → clear. 2. Open `/`. 3. Search `char`. 4. Open Charizard. 5. **Add to team**. 6. Go back and add 5 more from the cards. 7. Try to add a 7th. 8. Open **Team**. 9. Name the team "Kanto Classics". 10. Nickname Charizard "Blaze". 11. Remove one member. 12. Reload. | The URL shows `?q=char`. A snackbar appears after each add, and the header count goes up to 6/6. At 6, the add buttons say "Team full". The team page shows 6 members and the summary. The name and nickname save with confirmation. After removing a member, the slot is empty and the summary updates. After reloading, the team, name and nicknames are unchanged. | | |
| J2 | **Find by number** | Search `25`, then `#025`. | Only Pikachu is shown both times. | | |
| J3 | **Keyboard only** | Repeat J1 using only Tab, Shift+Tab, Enter, Space, Esc and the arrow keys. | Everything is reachable. Focus is always visible. The skip link works. Dialogs trap focus and return it when closed. Esc closes dialogs. There are no keyboard traps. | | |
| J4 | **Mobile (360 px)** | Repeat J1 in device mode at 360 × 800. | 2-column grid, no horizontal scrolling, every button tappable (≥ 44 px), and the team summary readable below the members. | | |

---

## 3. Edge cases

| ID | Case | Steps | Expected | Result | Notes |
|---|---|---|---|---|---|
| E1 | No search results | Search `zzzz`. | An empty state saying "No Pokémon match "zzzz"" with **Clear search**. Clearing shows the full list again. | | |
| E2 | Messy input | Search `  MR. MIME `. | Mr. Mime is found. | | |
| E3 | Invalid characters | Search `pika$`. | An error message under the field. The list is not filtered by the invalid text and nothing crashes. | | |
| E4 | Bad page numbers | Open `/?page=999`, `/?page=abc` and `/?page=-2`. | The Pokédex shows a valid page (clamped or page 1). No crash. | | |
| E5 | Unknown Pokémon | Open `/pokemon/notapokemon`. | "We couldn't find a Pokémon called "notapokemon"." with a link back. | | |
| E6 | Unknown route | Open `/this/does/not/exist`. | The 404 page with links to the Pokédex and the team. | | |
| E7 | Offline + Retry | DevTools → Network → **Offline**, then reload `/` with an empty cache (or go to a new page). Switch back online and press **Retry**. | An error message with Retry while offline. Retry loads the data once online. | | |
| E8 | Seventh member | With 6 members, try to add another from a card and from a detail page. | Impossible. The buttons show "Team full" and an info message explains why. | | |
| E9 | Duplicate | Add Pikachu, then look at its card again. | The button now says **Remove**, so Pikachu can't be added twice. | | |
| E10 | Team name validation | Try `""`, `"ab"`, a 25-character name and `"Team<script>"`, then `"Kanto Classics"`. | The right error for each invalid value, with `aria-invalid` set and focus on the field after submit. The valid name saves with a snackbar. | | |
| E11 | Nickname validation | Enter 13 characters, then 12, then an empty value. | 13 shows an error. 12 saves. Empty saves and the card shows the species name. | | |
| E12 | Persistence | Add 3 members, then close and reopen the tab. | Same team, name and nicknames. | | |
| E13 | Corrupted storage | In DevTools → Application, edit the `pokemon-team-builder:team` value to `{oops`, then reload. | The app loads with an empty team. No crash and no console error. | | |
| E14 | Clear team | **Clear team** → **Cancel**, then **Clear team** → confirm. | Cancel keeps the team. Confirming empties it and shows the empty state. The team name is kept. | | |
| E15 | Missing image | Find a Pokémon with no sprite, or temporarily break a sprite URL in DevTools. | A placeholder with the alt text "No image available". | | |
| E16 | Header count | Remove a member from the detail page. | The header count updates immediately. | | |
| E17 | Console | Do J1 with the console open (dev and preview). | No errors or warnings. | | |
| E18 | Type filter (S1) | Choose **Fire**, then search `char`, then go to page 2. | Only Fire types are shown, combined with the search. The page resets when the filter changes. The URL holds `?type=fire`. | | |
| E19 | Shiny toggle (S2) | Toggle **Shiny** on Charizard. | The artwork and its alt text change. | | |
| E20 | Dark mode (S3) | Toggle dark mode, then reload. | Readable text and chips, and the mode is remembered after reload. | | |

---

## 4. Lighthouse (Chrome DevTools → Lighthouse, Incognito, preview build)

**Run on:** 6 Dec, Lighthouse 13.7 (command line) in Chrome for Testing 158 (headless), against the production build (`npm run build` + `vite preview`), Lighthouse's default mobile emulation (slow 4G, 4× slower CPU). Commit `2e281b5`. For `/team`, a two-member team was saved in the browser first.

| Page | Accessibility | Best practices | Performance (info only) | Notes |
|---|---|---|---|---|
| `/` | 100 | 100 | 84 | SEO 92: no `robots.txt`. Total Blocking Time 670 ms (one 664 kB JS bundle). |
| `/pokemon/charizard` | 100 | 100 | 78 | SEO 92 (`robots.txt`). The artwork is the largest paint, at 3.5 s; Total Blocking Time 480 ms. |
| `/team` (with members) | 100 | 100 | 84 | SEO 92 (`robots.txt`). |
| `/nope` | 100 | 100 | 91 | SEO 91 (`robots.txt`). |

**SEO** was 91–92 on every page because there was no `robots.txt` (the server answered with `index.html`). After adding `public/robots.txt` (step 4.6): **SEO 100** on `/`, Accessibility still 100.

Also checked with axe-core 4.14 (the engine behind Lighthouse's accessibility audits) in Firefox: no violations on 10 page states (including both dialogs, an empty search and an empty team), in day and night mode.

---

## 5. Final repository check

| Check | Result |
|---|---|
| `npm run lint` passes | |
| `npm run test:run` passes | |
| `npm run build` passes | |
| Fresh clone → `npm install` → `npm run dev` works | |
| No `node_modules`, `dist`, `.env` or unrelated files on GitHub | |
| README matches the submitted app | |

---

## 6. Bugs found and fixed

| Date | Bug | Fix (commit) |
|---|---|---|
| | | |
