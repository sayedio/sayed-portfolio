import type { SiteVisuals } from "@/types";
import type { ThemeId } from "@/lib/ThemeContext";

export const THEME_SYNC_CHANNEL = "portfolio-theme-sync";
export const THEME_SYNC_STORAGE_KEY = "portfolio-theme-sync-payload";

/**
 * Curated per-theme visual defaults for Hero wave opacity, Frame/Diagonal
 * lines (opacity, width, color), and Horizontal Divider (HR) lines.
 * Empty string for colors means "inherit the active theme's CSS token".
 */
export const THEME_DEFAULT_VISUALS: Record<ThemeId, SiteVisuals> = {
  nebula: {
    waveOpacity: 1.4,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  obsidian: {
    waveOpacity: 1.5,
    railLineOpacity: 0.9,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.95,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  forest: {
    waveOpacity: 1.35,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  sunset: {
    waveOpacity: 1.35,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  monolith: {
    waveOpacity: 1.3,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  aether: {
    waveOpacity: 1.4,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  vesper: {
    waveOpacity: 1.4,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  jade: {
    waveOpacity: 1.4,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  crimson: {
    waveOpacity: 1.35,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  cobalt: {
    waveOpacity: 1.45,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  moss: {
    waveOpacity: 1.35,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  quartz: {
    waveOpacity: 1.35,
    railLineOpacity: 0.85,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.9,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  void: {
    waveOpacity: 1.55,
    railLineOpacity: 0.9,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.95,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  "noir-prism": {
    waveOpacity: 1.5,
    railLineOpacity: 0.9,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.95,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  eclipse: {
    waveOpacity: 1.45,
    railLineOpacity: 0.9,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.95,
    hrLineColor: "",
    hrLineWidth: 1,
  },
  glacier: {
    waveOpacity: 1.45,
    railLineOpacity: 0.9,
    railLineColor: "",
    railLineWidth: 1,
    hrLineOpacity: 0.95,
    hrLineColor: "",
    hrLineWidth: 1,
  },
};

export function getThemeDefaultVisuals(themeId: string): SiteVisuals {
  const found = (THEME_DEFAULT_VISUALS as Record<string, SiteVisuals>)[themeId];
  return found ? { ...found } : { ...THEME_DEFAULT_VISUALS.nebula };
}

export function applyVisualVars(visuals: SiteVisuals): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--wave-opacity", String(visuals.waveOpacity));
  root.style.setProperty("--frame-line-opacity", String(visuals.railLineOpacity));
  root.style.setProperty("--frame-line-width", `${visuals.railLineWidth ?? 1}px`);
  root.style.setProperty("--hr-line-opacity", String(visuals.hrLineOpacity ?? 1));
  root.style.setProperty("--hr-line-width", `${visuals.hrLineWidth ?? 1}px`);
  if (visuals.railLineColor?.trim()) {
    root.style.setProperty("--frame-line-custom", visuals.railLineColor.trim());
  } else {
    root.style.removeProperty("--frame-line-custom");
  }
  if (visuals.hrLineColor?.trim()) {
    root.style.setProperty("--hr-line-custom", visuals.hrLineColor.trim());
  } else {
    root.style.removeProperty("--hr-line-custom");
  }
}

export interface ThemeSyncPayload {
  theme: ThemeId;
  visuals: SiteVisuals;
  at: number;
}

export function broadcastThemeVisuals(theme: ThemeId, visuals: SiteVisuals): void {
  if (typeof window === "undefined") return;
  const payload: ThemeSyncPayload = { theme, visuals, at: Date.now() };
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(THEME_SYNC_CHANNEL);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel errors in restricted contexts.
  }
  try {
    window.localStorage.setItem(THEME_SYNC_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode errors.
  }
}
