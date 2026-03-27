"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Like useState but persists to localStorage. SSR-safe — returns
 * defaultValue on the server and reads localStorage on mount.
 */
export function usePersistedState<T>(
  key: string,
  defaultValue: T
): readonly [T, (value: T) => void] {
  const [state, setState] = useState<T>(defaultValue);

  // Read from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        setState(JSON.parse(stored) as T);
      }
    } catch {
      // localStorage unavailable or invalid JSON — use default
    }
  }, [key]);

  const setValue = useCallback(
    (value: T) => {
      setState(value);
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // localStorage unavailable — state still updates in memory
      }
    },
    [key]
  );

  return [state, setValue] as const;
}
