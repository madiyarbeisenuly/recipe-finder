import { useEffect, useState } from 'react';

export function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null });

  useEffect(() => {
    if (!url) return undefined;
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => setResult({ url, data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setResult({ url, data: null, error: err.message });
        }
      });

    return () => controller.abort();
  }, [url]);

  const settled = result.url === url;
  return {
    data: settled ? result.data : null,
    error: settled ? result.error : null,
    loading: Boolean(url) && !settled,
  };
}