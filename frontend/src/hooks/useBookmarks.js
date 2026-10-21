import { useState } from "react";
import { clearBookmarks, getBookmarkIds, setBookmarked } from "../state/bookmarks.js";

export function useBookmarks() {
  const [ids, setIds] = useState(getBookmarkIds);
  const toggle = (id) => {
    setBookmarked(id, !ids.includes(id));
    setIds(getBookmarkIds());
  };
  const clear = () => { clearBookmarks(); setIds([]); };
  return { ids, isBookmarked: (id) => ids.includes(id), toggle, clear };
}
