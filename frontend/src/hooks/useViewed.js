import { useState } from "react";
import { getViewedMap, markViewed } from "../state/viewed.js";

export function useViewed() {
  const [map, setMap] = useState(getViewedMap);
  const isViewed = (q) => (map[q.subject] || []).includes(q.id);
  const mark = (q) => {
    if (isViewed(q)) return;
    markViewed(q.subject, q.id);
    setMap(getViewedMap());
  };
  return { isViewed, mark };
}
