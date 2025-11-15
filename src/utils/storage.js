const STORAGE_KEY = "bill-splitter-v1";

export function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadAll error", e);
    return null;
  }
}

export function saveAll(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("saveAll error", e);
  }
}

export function clearAll() {
  localStorage.removeItem(STORAGE_KEY);
}
