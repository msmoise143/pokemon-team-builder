// Thrown when the server answers with an error status (404, 500…).
// Callers can check error.status, e.g. to show "not found" for a 404.
export class HttpError extends Error {
  constructor(status, url) {
    super(`Request failed with status ${status}: ${url}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

// URL → the promise of its JSON, kept for the whole session (until the page reloads).
// It lives outside React on purpose: every component shares it, and it survives re-renders.
const cache = new Map();

// Fetches a URL and parses its JSON, at most once per URL.
// The cache holds the PROMISE, not the result, so two components asking for the same URL
// at the same moment (or React StrictMode running an effect twice) share ONE request.
export function fetchJson(url) {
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
    .catch((error) => {
      // Never keep a failure in the cache, so that Retry really tries again.
      cache.delete(url);
      throw error;
    });

  cache.set(url, request);
  return request;
}
