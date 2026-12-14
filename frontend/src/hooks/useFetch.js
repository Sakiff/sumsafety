import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

export default function useFetch(url) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    const proxyCatalogue = import.meta.env.PROD
      && window.location.hostname.endsWith(".netlify.app")
      && (url === "/products" || url.startsWith("/products/"));
    const config = { signal: controller.signal };
    if (proxyCatalogue) {
      config.baseURL = "/catalog-api";
      config.withCredentials = false;
    }
    axiosInstance.get(url, config).then(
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
