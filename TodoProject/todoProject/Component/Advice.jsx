import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`fetch error status : ${res.status}`);
      }
      const result = await res.json();
      setData(result);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return [isLoading, data];
};

function Advice() {
  const [isLoading, data] = useFetch(
    "https://korean-advice-open-api.vercel.app/api/advice"
  );

  return (
    <>
      <h2>명언 타임</h2>
      {!isLoading && (
        <div className="advice">
          {data.message} <br /> - {data.author} -
        </div>
      )}
    </>
  );
}

export default Advice;
