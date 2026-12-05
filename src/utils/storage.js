// Safe access to localStorage. It can fail in ways the app shouldn't crash on:
// - blocked by the browser (privacy settings, some private-browsing modes): access throws
// - full: saving throws
// - holding broken or unexpected data (e.g. edited by hand in DevTools)
// These helpers never throw; the app just carries on with a fallback.

// Returns the saved value, or `fallback` if there is none, it isn't valid JSON,
// `validate` rejects it, or storage can't be read at all.
export function readJSON(key, fallback, validate = () => true) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    return validate(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

// Saves a value as JSON. Returns true if it worked, false if storage refused it.
export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
