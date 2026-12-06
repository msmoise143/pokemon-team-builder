// Thrown when the server answers with an error status (404, 500…).
// Callers can check error.status, e.g. to show "not found" for a 404.
export class HttpError extends Error {
  constructor(status, url) {
    super(`Request failed with status ${status}: ${url}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

// URL → the promise of its data, kept for the whole session (until the page reloads).
// It lives outside React on purpose: every component shares it, and it survives re-renders.
const cache = new Map();

// The default: keep the whole answer.
const keepAsIs = (json) => json;

// Fetches a URL, parses its JSON and passes it through `transform`, at most once per URL.
// The cache holds the PROMISE, not the result, so two components asking for the same URL
// at the same moment (or React StrictMode running an effect twice) share ONE request.
// Only the transformed data is kept: a Pokémon's full answer is 300–700 KB (mostly moves the
// app never shows), so keeping those would use more and more memory while browsing.
// (So a URL must always be read with the same transform. In this app, each one is.)
export function fetchJson(url, transform = keepAsIs) {
  if (cache.has(url)) {
    return cache.get(url);
  }

  const request = fetch(url)
    .then((response) => {
      // fetch only rejects on network failure; a 404 or 500 still "succeeds", so check it here.
      if (!response.ok) {
        throw new HttpError(response.status, url);
      }
      return response.json();
    })
    .then(transform)
    .catch((error) => {
      // Never keep a failure in the cache, so that Retry really tries again.
      cache.delete(url);
      throw error;
    });

  cache.set(url, request);
  return request;
}
