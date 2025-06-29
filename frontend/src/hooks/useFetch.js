import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!!url); // yalnız URL varsa loading true olsun
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return; // URL yoxdursa heçnə etmə

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(url);
        setData(res.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
