import { useEffect, useState } from "react";

const UseFetch = (url) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`fetch error status : ${res.status}`);
      }
      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err?.message || String(err));
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return [isLoading, data, error];
};

export default UseFetch;
