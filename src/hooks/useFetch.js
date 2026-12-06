import { useCallback, useEffect, useState } from 'react';
import { fetchJson } from '../api/fetchJson.js';

// Loads JSON from a URL and tracks its state for a component.
// Returns { data, status, error, retry }, where status is 'idle' | 'loading' | 'success' | 'error'.
// Pass url = null to load nothing (status 'idle').
// `transform` (optional) turns the JSON into what the component needs; `data` is its result.
// Pass a function defined outside the component, so it's the same one on every render.
export function useFetch(url, transform) {
  // retry() bumps this number, which gives the request a new key and runs the effect again.
  const [attempt, setAttempt] = useState(0);

  // The last result we received, labelled with the request it belongs to.
  const [result, setResult] = useState({ key: null, data: null, error: null });

  // Identifies one request: the URL plus which attempt it is.
  const requestKey = `${url}#${attempt}`;

  useEffect(() => {
    if (url === null) {
      return undefined;
    }

    // If the URL changes (or the component unmounts) before the answer arrives,
    // the cleanup below sets this flag, and the late answer is ignored.
    let ignore = false;

    fetchJson(url, transform)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data, error: null });
      })
      .catch((error) => {
        if (!ignore) setResult({ key: requestKey, data: null, error });
      });

    return () => {
      ignore = true;
    };
  }, [url, requestKey, transform]);

  // "Loading" is never stored: it's worked out. If our last result isn't for this request,
  // the answer hasn't arrived yet. (No setState at the start of the effect, so no extra render.)
  const status =
    url === null ? 'idle'
    : result.key !== requestKey ? 'loading'
    : result.error ? 'error'
    : 'success';

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    // Only hand out data and errors that belong to the current request,
    // so a new page never shows the previous page's data while it loads.
    data: status === 'success' ? result.data : null,
    status,
    error: status === 'error' ? result.error : null,
    retry,
  };
}
