import { useEffect, useState } from 'react';

// Small persisted-state hook. All access is wrapped in try/catch (private mode, SSR, quota).
export default function useLocalStorage(key, initial) {
  const getInitial = () => (typeof initial === 'function' ? initial() : initial);
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : getInitial();
    } catch {
      return getInitial();
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value]);
  return [value, setValue];
}
