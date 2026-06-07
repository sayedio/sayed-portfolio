"use client";

import { useEffect, useMemo, useState } from "react";

export interface ThemeAccents {
  /** `--color-tertiary` (the theme's accent / third highlight color). */
  accent: string;
  /** `--color-outline-variant` (the theme's border / divider color). */
  border: string;
  /** `--color-on-surface` (readable text on the card's themed stage). */
  onSurface: string;
  /** `--color-on-primary` (readable text on the primary swatch). */
  onPrimary: string;
  /** `--color-surface` (a raised neutral that the card can use). */
  surface: string;
}

const cache = new Map<string, ThemeAccents>();

/**
 * Read the design-token CSS variables (`--color-tertiary`,
 * `--color-outline-variant`, etc.) for each theme id, by temporarily
 * applying its `.theme-{id}` class to a hidden probe element and asking
 * the browser for the computed values.
 *
 * The result is cached module-globally so the probe is created at most
 * once per theme id for the whole session, even across navigations.
 */
function readVars(ids: readonly string[]): Record<string, ThemeAccents> {
  const out: Record<string, ThemeAccents> = {};
  if (typeof document === "undefined") return out;

  const probe = document.createElement("div");
  probe.setAttribute("aria-hidden", "true");
  probe.style.position = "absolute";
  probe.style.left = "-9999px";
  probe.style.top = "0";
  probe.style.width = "1px";
  probe.style.height = "1px";
  probe.style.pointerEvents = "none";
  probe.style.visibility = "hidden";
  document.body.appendChild(probe);

  for (const id of ids) {
    const cached = cache.get(id);
    if (cached) {
      out[id] = cached;
      continue;
    }
    probe.className = `theme-${id}`;
    const cs = getComputedStyle(probe);
    const accents: ThemeAccents = {
      accent: cs.getPropertyValue("--color-tertiary").trim() || "#888",
      border: cs.getPropertyValue("--color-outline-variant").trim() || "#666",
      onSurface: cs.getPropertyValue("--color-on-surface").trim() || "#ffffff",
      onPrimary: cs.getPropertyValue("--color-on-primary").trim() || "#000000",
      surface: cs.getPropertyValue("--color-surface").trim() || "#111111",
    };
    out[id] = accents;
    cache.set(id, accents);
  }

  probe.className = "";
  probe.remove();

  return out;
}

export function useThemeAccents(
  themeIds: readonly string[],
): Record<string, ThemeAccents> {
  const key = useMemo(() => themeIds.join("|"), [themeIds]);
  const [vars, setVars] = useState<Record<string, ThemeAccents>>(() =>
    typeof document === "undefined" ? {} : readVars(themeIds),
  );

  useEffect(() => {
    setVars(readVars(themeIds));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return vars;
}
