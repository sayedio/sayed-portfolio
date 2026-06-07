"use client";

import { useMemo } from "react";
import type { IconType } from "react-icons";
import { HiOutlineCheck } from "react-icons/hi";
import { useDraft } from "@/lib/admin/use-draft";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { isThemeId, useTheme, type ThemeId } from "@/lib/ThemeContext";
import { useThemeAccents, type ThemeAccents } from "@/lib/use-theme-accents";
import type { SiteData, ThemeDescriptor } from "@/types";

/**
 * Pick a readable text color for a hex background using relative luminance.
 * Returns near-black for light backgrounds, near-white for dark ones.
 */
function contrastOn(hex: string): string {
  const h = hex.replace("#", "").trim();
  if (h.length !== 3 && h.length !== 6) return "#ffffff";
  const expand = (s: string) =>
    h.length === 3 ? s.split("").map((c) => c + c).join("") : s;
  const full = expand(h);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return "#ffffff";
  const toLin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  return L > 0.55 ? "#1a1d29" : "#ffffff";
}

interface PaletteStop {
  background: string;
  letter: string;
}

/**
 * Build the four "A" palette stops for a card.
 * Order: primary · secondary · border · accent.
 * The 3rd stop uses the theme's `--color-outline-variant` (border color);
 * the 4th uses `--color-tertiary` (accent). Both are read from the theme's
 * CSS class so we don't need to duplicate them in the data file.
 */
function paletteFor(theme: ThemeDescriptor, accents: ThemeAccents): PaletteStop[] {
  return [
    { background: theme.primary, letter: contrastOn(theme.primary) },
    { background: theme.secondary, letter: contrastOn(theme.secondary) },
    { background: accents.border, letter: contrastOn(theme.background) },
    { background: accents.accent, letter: contrastOn(accents.accent) },
  ];
}

export default function ThemePage() {
  const [site, setSite, reset] = useDraft("site");
  const { theme: liveTheme, setTheme } = useTheme();

  const themes = useMemo(() => site.theme.themes ?? [], [site.theme.themes]);
  const themeIds = useMemo(() => themes.map((t) => t.id), [themes]);
  const accents = useThemeAccents(themeIds);
  const Check = useMemo<IconType | null>(
    () => HiOutlineCheck as unknown as IconType,
    [],
  );

  // What the data file says is the active theme (the saved value).
  const savedActive: ThemeId = isThemeId(site.theme.active)
    ? (site.theme.active as ThemeId)
    : "nebula";
  // What the user is currently looking at (saved value + any live preview).
  // Falls back to the live context value (which mirrors the html class)
  // so other open tabs stay in sync with the server.
  const displayed: ThemeId = liveTheme ?? savedActive;

  const handlePick = (id: string) => {
    if (!isThemeId(id)) return;
    const next = id as ThemeId;
    // 1) Live preview: apply the theme class to <html> right now so the
    //    dashboard itself shows the new colors.
    setTheme(next);
    // 2) Update the local draft so the SaveBar's dirty check fires and
    //    the "Save changes" button enables.
    const nextSite: SiteData = {
      ...site,
      theme: { ...site.theme, active: next },
    };
    setSite(nextSite);
  };

  const handleReset = () => {
    reset();
    // After reset, the draft matches the saved value — revert the live
    // theme class to whatever the data file says.
    setTheme(savedActive);
  };

  return (
    <div className="theme-page">
      <div className="theme-page-header">
        <PageHeader
          eyebrow="System"
          title="Theme"
          description="Pick a theme package. Each one is a full design-system override — primary, secondary, accent, surfaces, borders, and frame colors all switch together. Live preview is on; click Save to apply across the public site."
        />
      </div>

      <div className="theme-page-scroll">
        <div className="theme-grid">
          {themes.map((t) => {
            const isActive = displayed === t.id;
            const isSaved = savedActive === t.id;
            const palette = paletteFor(t, accents[t.id] ?? FALLBACK_ACCENTS);
            const themeAccents = accents[t.id] ?? FALLBACK_ACCENTS;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handlePick(t.id)}
                className={`theme-card${isActive ? " theme-card--active" : ""}`}
                aria-pressed={isActive}
              >
                <div
                  className="theme-card-stage"
                  style={{ background: t.background }}
                >
                  <div className="theme-card-pills">
                    <span
                      className="theme-card-pill"
                      style={{ background: t.primary }}
                      aria-hidden
                    />
                    <span
                      className="theme-card-pill"
                      style={{ background: t.secondary }}
                      aria-hidden
                    />
                  </div>
                  <div className="theme-card-inputs">
                    <span
                      className="theme-card-input"
                      style={{
                        borderColor: themeAccents.border,
                        background: `color-mix(in srgb, ${themeAccents.border} 18%, transparent)`,
                      }}
                      aria-hidden
                    />
                    <span
                      className="theme-card-input theme-card-input--active"
                      style={{
                        borderColor: t.primary,
                        background: `color-mix(in srgb, ${t.primary} 12%, transparent)`,
                      }}
                      aria-hidden
                    />
                  </div>
                  <div className="theme-card-palettes">
                    {palette.map((p, i) => (
                      <span
                        key={i}
                        className="theme-card-palette"
                        style={{
                          background: p.background,
                          color: p.letter,
                        }}
                        aria-hidden
                      >
                        A
                      </span>
                    ))}
                  </div>
                  {isSaved ? (
                    <span className="theme-card-active-badge">
                      {Check ? <Check /> : null} Active
                    </span>
                  ) : null}
                  {isActive && !isSaved ? (
                    <span className="theme-card-preview-badge">Preview</span>
                  ) : null}
                </div>
                <div className="theme-card-label">
                  <span className="theme-card-name">{t.name}</span>
                  <span className="theme-card-id">theme-{t.id}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="dash-hint" style={{ marginTop: 24 }}>
          Live preview is on: the theme class is applied to the page as soon as
          you click a card. Click <strong>Save changes</strong> (top-right) to
          write the selection to <code>site.json</code> so the public site
          adopts it too. Click <strong>Reset</strong> to revert to the saved
          value.
        </div>
      </div>

      <SaveBar
        slice={{ kind: "site", data: site }}
        resetLabel="Theme"
        onReset={handleReset}
        className="dash-savebar--floating dash-savebar--compact"
      />
    </div>
  );
}

/** Fallback used only while `useThemeAccents` is still computing on first paint. */
const FALLBACK_ACCENTS: ThemeAccents = {
  accent: "#888888",
  border: "#555555",
  onSurface: "#ffffff",
  onPrimary: "#000000",
  surface: "#111111",
};
