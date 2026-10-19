// A Bookmark is saved in this browser only, so every Student has their own list.
const KEY = "bookmarks";

export function getBookmarkIds() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
export function setBookmarked(id, on) {
  const ids = getBookmarkIds().filter((x) => x !== id);
  if (on) ids.push(id);
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage blocked: ignore */ }
}
export function clearBookmarks() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
