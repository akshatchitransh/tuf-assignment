import { useState, useEffect } from 'react';

/**
 * A hook that syncs state with localStorage.
 * @param {string} key - localStorage key
 * @param {*} initialValue - default value if nothing in storage
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // silently ignore write errors (e.g. private browsing quota)
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}