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

export const THEME_IDS = [
  "nebula",
  "obsidian",
  "forest",
  "sunset",
  "midnight",
  "aurora",
  "carbon",
  "onyx",
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
  "cmyk",
  "autumn",
  "business",
  "acid",
  "lemonade",
  "night",
  "coffee",
  "winter",
  "dim",
  "nord",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export function isThemeId(value: string): value is ThemeId {
  return (THEME_IDS as readonly string[]).includes(value);
}

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId) => void;
  available: readonly ThemeId[];
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  /**
   * The active theme as loaded from the data file (`site.json` →
   * `theme.active`). This is the single source of truth; the value is
   * mirrored to `<html class="theme-{id}">` so the page renders in the
   * right colors from the very first paint.
   */
  defaultTheme: string;
}

function normalizeTheme(value: string, fallback: ThemeId): ThemeId {
  return isThemeId(value) ? value : fallback;
}

export function ThemeProvider({ children, defaultTheme }: ThemeProviderProps) {
  const initial: ThemeId = normalizeTheme(defaultTheme, "nebula");
  const [theme, setThemeState] = useState<ThemeId>(initial);

  // Sync the theme class to <html> every time `theme` changes. We do this
  // in a layout effect so the class is on the element before the next
  // paint, avoiding a flash of the wrong colors. We also run it once on
  // mount in case the class was missing entirely (e.g. during hydration).
  useLayoutEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    applyThemeClass(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, available: THEME_IDS }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/**
 * Apply the theme class to <html>. Nebula is the default and is
 * represented by an empty class (the :root values in globals.css
 * are the Nebula tokens). Any other theme is a `.theme-{id}` class.
 */
function applyThemeClass(theme: ThemeId): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const id of THEME_IDS) {
    if (id !== "nebula") root.classList.remove(`theme-${id}`);
  }
  if (theme !== "nebula") root.classList.add(`theme-${theme}`);
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
