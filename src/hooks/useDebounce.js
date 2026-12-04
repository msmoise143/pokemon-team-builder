import { useEffect, useState } from 'react';

// Returns `value`, but only after it has stopped changing for `delay` ms.
// Typing "charizard" quickly gives ONE update at the end instead of nine.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // Every new value starts a fresh timer…
    const timer = setTimeout(() => setDebounced(value), delay);
    // …and cancels the previous one, so only the last value (after a pause) gets through.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
