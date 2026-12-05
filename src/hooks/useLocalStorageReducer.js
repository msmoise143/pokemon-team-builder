import { useEffect, useReducer } from 'react';
import { readJSON, writeJSON } from '../utils/storage.js';

// useReducer whose state survives reloads: it's read from localStorage once, when the
// component first renders, and saved again after every change.
// `validate` checks the saved data; anything missing, broken or invalid means `initialState`.
export function useLocalStorageReducer(key, reducer, initialState, validate) {
  // The third argument is "lazy initialisation": React calls it ONCE, on the first render,
  // to build the starting state. Without it, storage would be read on every render.
  const [state, dispatch] = useReducer(reducer, initialState, (initial) => readJSON(key, initial, validate));

  // Save after every change. (On the first render this also replaces broken saved data
  // with the clean starting state.)
  useEffect(() => {
    writeJSON(key, state);
  }, [key, state]);

  return [state, dispatch];
}
