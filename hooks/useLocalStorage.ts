import { useCallback, useSyncExternalStore } from "react";

function notifyStorageListeners() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("local-storage"));
  }
}

/**
 * Same-tab + cross-tab persistence without setState-in-effect patterns.
 */
export function useLocalStorage(
  key: string | null,
  initialValue: string = "",
): readonly [string, (value: string) => void] {
  const subscribe = useCallback((onStoreChange: () => void) => {
    if (typeof window === "undefined") return () => {};
    const listener = () => onStoreChange();
    window.addEventListener("storage", listener);
    window.addEventListener("local-storage", listener);
    return () => {
      window.removeEventListener("storage", listener);
      window.removeEventListener("local-storage", listener);
    };
  }, []);

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined" || !key) return initialValue;
    return localStorage.getItem(key) ?? initialValue;
  }, [key, initialValue]);

  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => initialValue,
  );

  const setValue = useCallback(
    (value: string) => {
      if (!key) return;
      localStorage.setItem(key, value);
      notifyStorageListeners();
    },
    [key],
  );

  return [snapshot, setValue] as const;
}
