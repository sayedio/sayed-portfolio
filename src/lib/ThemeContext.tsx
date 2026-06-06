"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme: Theme;
  storageKey: string;
}

export function ThemeProvider({
  children,
  defaultTheme,
  storageKey,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  // Hydrate from localStorage *before* paint. useLayoutEffect runs
  // synchronously after the DOM is updated but before the browser
  // commits the next frame, so the <html> class is in the right state
  // when the user first sees the page — no flash of wrong theme, and
  // the entire child tree is rendered on the first paint (no `return
  // null` blocker that used to delay every page by a full frame).
  useLayoutEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey) as Theme | null;
      const initial: Theme =
        stored === "dark" || stored === "light" ? stored : defaultTheme;
      if (initial !== theme) {
        setThemeState(initial);
      }
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(initial);
    } catch {
      // localStorage may be unavailable (private mode, etc.) — keep defaultTheme.
    }
    // We intentionally only run this on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultTheme, storageKey]);

  const applyTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* ignore */
      }
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(next);
    },
    [storageKey],
  );

  const setTheme = useCallback(
    (next: Theme) => applyTheme(next),
    [applyTheme],
  );

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [applyTheme, theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
