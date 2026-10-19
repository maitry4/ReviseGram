// Viewed = the Student reached an Interview Question. Automatic, kept in this browser, per Subject.
const KEY = "viewed";

export function getViewedMap() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch { return {}; }
}
export function markViewed(subject, id) {
  const all = getViewedMap();
  const ids = all[subject] || [];
  if (ids.includes(id)) return;
  all[subject] = [...ids, id];
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage blocked: ignore */ }
}
