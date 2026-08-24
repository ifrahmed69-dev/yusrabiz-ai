// Thin wrapper around localStorage so the rest of the app never touches
// the browser API directly. MVP has no backend — this is the database.

const NAMESPACE = 'yusrabiz';

function key(name) {
  return `${NAMESPACE}:${name}`;
}

export function loadCollection(name, fallback = []) {
  try {
    const raw = window.localStorage.getItem(key(name));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    console.warn(`YusraBiz: could not read "${name}" from storage`, err);
    return fallback;
  }
}

export function saveCollection(name, value) {
  try {
    window.localStorage.setItem(key(name), JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`YusraBiz: could not save "${name}" to storage`, err);
    return false;
  }
}

export function makeId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}
