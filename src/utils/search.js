// Pure helpers for the Pokédex list: no React, no fetching, so they're easy to test (step 2.5).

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
