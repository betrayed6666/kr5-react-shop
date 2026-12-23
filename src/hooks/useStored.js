import { useState, useEffect } from "react";
export default function useStored(key, initial, valid) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved !== null && valid(saved)) return saved;
    } catch {
      /* При повреждённой записи используем начальное состояние. */
    }
    return initial;
  });
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      setFailed(true);
    }
  }, [key, value]);
  return [value, setValue, failed];
}
