"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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
  const [mounted, setMounted] = useState(false);

  // Hydrate from localStorage on mount.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey) as Theme | null;
      const initial: Theme =
        stored === "dark" || stored === "light" ? stored : defaultTheme;
      // Reading from localStorage and syncing to React state on mount is the
      // documented pattern for hydration; the cascading-render warning does
      // not apply here.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState(initial);
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(initial);
    } catch {
      // localStorage may be unavailable (private mode, etc.) — keep defaultTheme.
    }
    setMounted(true);
  }, [defaultTheme, storageKey]);

  const applyTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* ignore */
      }
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(next);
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

  // Avoid hydration mismatch — render nothing until the stored theme is loaded.
  if (!mounted) return null;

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
