import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

export default function useFetch(url) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    axiosInstance.get(url, { signal: controller.signal }).then(
      ({ data }) => {
        if (!controller.signal.aborted) setResult({ url, data, error: null });
      },
      (error) => {
        if (!controller.signal.aborted) setResult({ url, data: null, error });
      }
    );
    return () => controller.abort();
  }, [url]);

  if (!url || result?.url !== url) return { data: null, error: null, loading: Boolean(url) };
  return { data: result.data, error: result.error, loading: false };
}
