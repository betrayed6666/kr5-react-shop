import { useEffect, useState } from "react";
import { getProducts, getProductById } from "../api/productsApi";
export default function useProducts(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const key = String(productId) + "/" + attempt;
  useEffect(() => {
    const controller = new AbortController();
    const request =
      productId === undefined ? getProducts(controller.signal) : getProductById(productId, controller.signal);
    request
      .then((data) => {
        if (!controller.signal.aborted) setResult({ data, key });
      })
      .catch((err) => {
        if (err.name !== "AbortError" && !controller.signal.aborted)
          setResult({ error: "Не удалось загрузить книги. Проверьте подключение и повторите попытку.", key });
      });
    return () => controller.abort();
  }, [key, productId]);
  return {
    isLoading: result?.key !== key,
    error: result?.key === key ? result.error : null,
    data: result?.key === key ? result.data : null,
    retry: () => setAttempt((n) => n + 1),
  };
}
