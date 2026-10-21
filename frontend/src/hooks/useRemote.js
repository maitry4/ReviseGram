import { useEffect, useState } from "react";

export function useRemote(load, key) {
  const [state, setState] = useState({ data: null, error: false, loading: true });
  useEffect(() => {
    let live = true;
    setState({ data: null, error: false, loading: true });
    load()
      .then((data) => live && setState({ data, error: false, loading: false }))
      .catch(() => live && setState({ data: null, error: true, loading: false }));
    return () => { live = false; };
  }, [key]);
  return state;
}
