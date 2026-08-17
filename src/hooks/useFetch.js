import { useEffect, useState } from "react";

export default function useFetch(url) {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {

    setLoading(true);
    setError(false);

    fetch(url)

      .then((response) => {

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        return response.json();

      })

      .then((result) => {

        setData(result);
        setLoading(false);

      })

      .catch((error) => {

        console.log(error);

        setError(true);
        setLoading(false);

      });

  }, [url]);


  return {
    data,
    loading,
    error
  };
}