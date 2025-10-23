import { useEffect, useRef, useState } from "react";

const cache = new Map();

export default function useFetch(url) {
  const [data, setData] = useState(() => (cache.has(url) ? cache.get(url) : null));
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(() => !cache.has(url));
  const retryRef = useRef(0);

  async function fetchData(signal) {
    if (!url) return;
    if (cache.has(url)) {
      setData(cache.get(url));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      cache.set(url, json);
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [url, retryRef.current]);

  function retry() {
    retryRef.current += 1;
    setError(null);
    setLoading(true);
  }

  return { data, error, loading, retry };
}
    