import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [state, setState] = useState({ data: null, error: "" });

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setState({ data, error: "" }))
      .catch(() => setState({ data: null, error: "Could not load data." }));
  }, [url]);

  return { ...state, loading: !state.data && !state.error };
}