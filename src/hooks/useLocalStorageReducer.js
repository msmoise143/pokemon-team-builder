import { useEffect, useEffectEvent, useReducer } from 'react';
import { readJSON, writeJSON } from '../utils/storage.js';

// An action only this hook uses: swap in a whole new state (one another tab saved).
const REPLACE = 'useLocalStorageReducer/replace';

// useReducer whose state survives reloads: it's read from localStorage once, when the
// component first renders, and saved again after every change. It also stays the same in
// every open tab of the app.
// `validate` checks the saved data; anything missing, broken or invalid means `initialState`.
export function useLocalStorageReducer(key, reducer, initialState, validate) {
  // The third argument is "lazy initialisation": React calls it ONCE, on the first render,
  // to build the starting state. Without it, storage would be read on every render.
  const [state, dispatch] = useReducer(
    (current, action) => (action.type === REPLACE ? action.state : reducer(current, action)),
    initialState,
    (initial) => readJSON(key, initial, validate),
  );

  // Save after every change. (On the first render this also replaces broken saved data
  // with the clean starting state.)
  useEffect(() => {
    writeJSON(key, state);
  }, [key, state]);

  // When another tab saves, the browser sends a "storage" event to every OTHER tab of the app.
  // Load the new value (checked like at start-up). Otherwise this tab would keep its old copy
  // and its next save would overwrite the other tab's change. (Saving it back changes nothing:
  // the text is identical, and storage events only fire for real changes.)
  // event.key is null when all of storage was cleared.
  const onStorage = useEffectEvent((event) => {
    if (event.key !== key && event.key !== null) return;
    dispatch({ type: REPLACE, state: readJSON(key, initialState, validate) });
  });
  useEffect(() => {
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return [state, dispatch];
}
