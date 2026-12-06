// Pure helpers for the Pokédex list: no React, no fetching, so they're easy to test
// (see search.test.js).

// The longest search the box accepts, and the characters it allows (plan.md §5):
// letters (accented ones too), numbers, spaces and - . ' # (plus the curly apostrophe ’
// that phone keyboards type).
export const MAX_SEARCH_LENGTH = 30;
const SEARCH_PATTERN = /^[\p{L}\p{N}\s\-.'’#]*$/u;
export const SEARCH_ERROR = "Search can only use letters, numbers, spaces and - . ' #";
export const SEARCH_LENGTH_ERROR = `Search can be at most ${MAX_SEARCH_LENGTH} characters.`;

// The message to show under the search box, or '' when the text is fine. (The box stops
// typing at 30 characters, but a longer ?q= can arrive in the URL.)
export function searchError(text) {
  if (!SEARCH_PATTERN.test(text)) return SEARCH_ERROR;
  if (text.length > MAX_SEARCH_LENGTH) return SEARCH_LENGTH_ERROR;
  return '';
}

export function isValidSearch(text) {
  return searchError(text) === '';
}

// Turns what the user typed into PokéAPI's name format, so it can be compared with names:
// "  Mr. Mime " → "mr-mime", "Farfetch'd" → "farfetchd", "#025" → "025", "Flabébé" → "flabebe".
export function normalizeQuery(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD') // split "é" into "e" + an accent mark…
    .replace(/[̀-ͯ]/g, '') // …and drop the accent marks
    .replace(/^#/, '') // "#25" → "25"
    .replace(/[.'’]/g, '') // "mr. mime" → "mr mime", "farfetch’d" → "farfetchd"
    .replace(/\s+/g, '-'); // "mr mime" → "mr-mime"
}

// Does one index entry ({ id, name }) match an already-normalized query?
// All digits: compare with the Pokédex number exactly ("25" finds Pikachu, not Ho-Oh #250).
// Otherwise: is it part of the name ("char" finds Charmander, Charmeleon and Charizard)?
// An empty query matches everything.
export function matchesQuery(entry, query) {
  if (query === '') return true;
  if (/^\d+$/.test(query)) return entry.id === Number(query);
  return entry.name.includes(query);
}

// Cuts one page out of a list. `page` may be anything (it comes from the URL), so it's
// corrected: a whole number is clamped to 1…pageCount, and anything else (NaN, 2.5) means page 1.
// Returns the page's items, the page actually shown, the page count, and the 1-based positions
// of its first and last item (for "Showing 13–24 of 1,025").
export function paginate(items, page, pageSize) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const wanted = Number.isInteger(page) ? page : 1;
  const current = Math.min(Math.max(wanted, 1), pageCount);

  const startIndex = (current - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);

  return {
    pageItems,
    page: current,
    pageCount,
    start: pageItems.length > 0 ? startIndex + 1 : 0,
    end: startIndex + pageItems.length,
  };
}
