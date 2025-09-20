import { useCallback, useState } from "react";

/**
 * Generic boolean flag handler; expand with domain-specific cases as needed.
 */
export function useBoolean(initialState = false) {
  const [value, setValue] = useState(initialState);

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((prev) => !prev), []);

  return { value, setTrue, setFalse, toggle } as const;
}
