import { useEffect, useState } from "react";
import * as api from "../api/client.js";

export function useSearch({ q, subject, priority }) {
  const [debouncedQ, setDebouncedQ] = useState(q.trim());
  const [state, setState] = useState({ data: null, error: false, loading: false });

  useEffect(() => {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      setDebouncedQ(trimmed);
      return;
    }
    const id = setTimeout(() => setDebouncedQ(trimmed), 300);
    return () => clearTimeout(id);
  }, [q]);

  useEffect(() => {
    if (debouncedQ.length < 2) {
      setState({ data: null, error: false, loading: false });
      return;
    }
    let live = true;
    setState({ data: null, error: false, loading: true });
    api.searchQuestions({ q: debouncedQ, subject, priority })
      .then((data) => live && setState({ data, error: false, loading: false }))
      .catch(() => live && setState({ data: null, error: true, loading: false }));
    return () => { live = false; };
  }, [debouncedQ, subject, priority]);

  return state;
}
