"use client";

import { useMemo } from "react";
import type { IconType } from "react-icons";
import { HiOutlineCheck } from "react-icons/hi";
import { useDraft } from "@/lib/admin/use-draft";
import { useEditor } from "@/lib/admin/editor";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { ColorField } from "@/components/dashboard/forms/ColorField";
import { isThemeId, useTheme, type ThemeId } from "@/lib/ThemeContext";
import { useThemeAccents, type ThemeAccents } from "@/lib/use-theme-accents";
import type { SiteData, SiteVisuals, ThemeDescriptor } from "@/types";

const DEFAULT_VISUALS: SiteVisuals = {
  waveOpacity: 1.5,
  railLineOpacity: 0.7,
  railLineColor: "",
  railLineWidth: 1,
  hrLineOpacity: 1,
  hrLineColor: "",
  hrLineWidth: 1,
};

function applyVisualVars(visuals: SiteVisuals) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--wave-opacity", String(visuals.waveOpacity));
  root.style.setProperty("--frame-line-opacity", String(visuals.railLineOpacity));
  root.style.setProperty("--frame-line-width", `${visuals.railLineWidth ?? 1}px`);
  root.style.setProperty("--hr-line-opacity", String(visuals.hrLineOpacity ?? 1));
  root.style.setProperty("--hr-line-width", `${visuals.hrLineWidth ?? 1}px`);
  if (visuals.railLineColor.trim()) {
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
  const { snapshot } = useEditor();
  const { theme: liveTheme, setTheme } = useTheme();

  const themes = useMemo(() => site.theme.themes ?? [], [site.theme.themes]);
  const themeIds = useMemo(() => themes.map((t) => t.id), [themes]);
  const accents = useThemeAccents(themeIds);
  const Check = useMemo<IconType | null>(
    () => HiOutlineCheck as unknown as IconType,
    [],
  );

  // What the saved database snapshot says is the active theme.
  const savedSite = snapshot.site;
  const savedActive: ThemeId = isThemeId(savedSite.theme.active)
    ? (savedSite.theme.active as ThemeId)
    : "nebula";
  const savedVisuals: SiteVisuals = {
    waveOpacity: savedSite.visuals?.waveOpacity ?? DEFAULT_VISUALS.waveOpacity,
    railLineOpacity:
      savedSite.visuals?.railLineOpacity ?? DEFAULT_VISUALS.railLineOpacity,
    railLineColor:
      savedSite.visuals?.railLineColor ?? DEFAULT_VISUALS.railLineColor,
    railLineWidth:
      savedSite.visuals?.railLineWidth ?? DEFAULT_VISUALS.railLineWidth,
    hrLineOpacity:
      savedSite.visuals?.hrLineOpacity ?? DEFAULT_VISUALS.hrLineOpacity,
    hrLineColor: savedSite.visuals?.hrLineColor ?? DEFAULT_VISUALS.hrLineColor,
    hrLineWidth: savedSite.visuals?.hrLineWidth ?? DEFAULT_VISUALS.hrLineWidth,
  };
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

  const visuals: SiteVisuals = {
    waveOpacity: site.visuals?.waveOpacity ?? DEFAULT_VISUALS.waveOpacity,
    railLineOpacity:
      site.visuals?.railLineOpacity ?? DEFAULT_VISUALS.railLineOpacity,
    railLineColor: site.visuals?.railLineColor ?? DEFAULT_VISUALS.railLineColor,
    railLineWidth: site.visuals?.railLineWidth ?? DEFAULT_VISUALS.railLineWidth,
    hrLineOpacity: site.visuals?.hrLineOpacity ?? DEFAULT_VISUALS.hrLineOpacity,
    hrLineColor: site.visuals?.hrLineColor ?? DEFAULT_VISUALS.hrLineColor,
    hrLineWidth: site.visuals?.hrLineWidth ?? DEFAULT_VISUALS.hrLineWidth,
  };

  const updateVisuals = (patch: Partial<SiteVisuals>) => {
    const nextVisuals: SiteVisuals = { ...visuals, ...patch };
    applyVisualVars(nextVisuals);
    setSite({ ...site, visuals: nextVisuals });
  };

  const handleReset = () => {
    reset();
    // After reset, the draft matches the saved value - revert the live
    // theme class and visual variables to whatever the database says.
    setTheme(savedActive);
    applyVisualVars(savedVisuals);
  };

  return (
    <div className="theme-page">
      <div className="theme-page-header">
        <PageHeader
          eyebrow="System"
          title="Theme"
          description="Pick a theme package. Each one is a full design-system override - primary, secondary, accent, surfaces, borders, and frame colors all switch together. Live preview is on; click Save to apply across the public site."
        />
      </div>

      <div className="theme-page-scroll">
        <div className="dash-card" style={{ marginBottom: 20 }}>
          <div className="dash-card-title">Hero Wave &amp; Frame Lines</div>
          <div className="dash-card-sub">
            Adjust the hero 3D wave visibility and the side rail / diagonal
            hatch lines across the site. Changes preview live; click Save
            changes to persist to PostgreSQL.
          </div>

          <div className="dash-form-grid" style={{ marginTop: 14 }}>
            <div className="dash-field">
              <label className="dash-label" htmlFor="wave-opacity-slider">
                <span>Hero Wave Opacity</span>
                <span style={{ opacity: 0.75, fontFamily: "monospace" }}>
                  {Math.round(visuals.waveOpacity * 100)}%
                </span>
              </label>
              <input
                id="wave-opacity-slider"
                type="range"
                min={0.1}
                max={2.5}
                step={0.05}
                value={visuals.waveOpacity}
                onChange={(e) =>
                  updateVisuals({ waveOpacity: Number(e.target.value) })
                }
                style={{ width: "100%", accentColor: "var(--color-primary)" }}
              />
              <div className="dash-hint">
                Controls brightness of the hero particle wave mesh (10% - 250%).
              </div>
            </div>

            <div className="dash-field">
              <label className="dash-label" htmlFor="rail-opacity-slider">
                <span>Frame &amp; Diagonal Lines Opacity</span>
                <span style={{ opacity: 0.75, fontFamily: "monospace" }}>
                  {Math.round(visuals.railLineOpacity * 100)}%
                </span>
              </label>
              <input
                id="rail-opacity-slider"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={visuals.railLineOpacity}
                onChange={(e) =>
                  updateVisuals({ railLineOpacity: Number(e.target.value) })
                }
                style={{ width: "100%", accentColor: "var(--color-primary)" }}
              />
              <div className="dash-hint">
                Controls visibility of vertical border rails and diagonal side lines (0% - 100%).
              </div>
            </div>

            <div className="dash-field">
              <label className="dash-label" htmlFor="rail-width-slider">
                <span>Frame &amp; Diagonal Lines Width</span>
                <span style={{ opacity: 0.75, fontFamily: "monospace" }}>
                  {visuals.railLineWidth ?? 1}px
                </span>
              </label>
              <input
                id="rail-width-slider"
                type="range"
                min={1}
                max={4}
                step={0.5}
                value={visuals.railLineWidth ?? 1}
                onChange={(e) =>
                  updateVisuals({ railLineWidth: Number(e.target.value) })
                }
                style={{ width: "100%", accentColor: "var(--color-primary)" }}
              />
              <div className="dash-hint">
                Controls thickness of vertical border rails and diagonal lines (1px - 4px).
              </div>
            </div>

            <div className="dash-field">
              <ColorField
                label="Frame & Diagonal Lines Color"
                value={visuals.railLineColor}
                onChange={(next) => updateVisuals({ railLineColor: next })}
                hint="Leave blank to inherit the active theme's frame line color."
              />
              {visuals.railLineColor ? (
                <button
                  type="button"
                  onClick={() => updateVisuals({ railLineColor: "" })}
                  className="dash-btn dash-btn--sm"
                  style={{ marginTop: 8, width: "fit-content" }}
                >
                  Reset to theme default
                </button>
              ) : null}
            </div>

            <div className="dash-field dash-field--full">
              <span className="dash-label">
                <span>Live Rail Preview</span>
              </span>
              <div
                style={{
                  height: 46,
                  borderRadius: 8,
                  border: `${visuals.railLineWidth ?? 1}px solid ${visuals.railLineColor || "var(--frame-line)"}`,
                  background: "var(--frame-bg, #030712)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 40,
                    borderRight: `${visuals.railLineWidth ?? 1}px solid ${visuals.railLineColor || "var(--frame-line)"}`,
                    backgroundImage: `repeating-linear-gradient(45deg, transparent 0px, transparent 10px, ${visuals.railLineColor || "var(--frame-line)"} 10px, ${visuals.railLineColor || "var(--frame-line)"} ${10 + (visuals.railLineWidth ?? 1)}px)`,
                    opacity: visuals.railLineOpacity,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: 40,
                    borderLeft: `${visuals.railLineWidth ?? 1}px solid ${visuals.railLineColor || "var(--frame-line)"}`,
                    backgroundImage: `repeating-linear-gradient(-45deg, transparent 0px, transparent 10px, ${visuals.railLineColor || "var(--frame-line)"} 10px, ${visuals.railLineColor || "var(--frame-line)"} ${10 + (visuals.railLineWidth ?? 1)}px)`,
                    opacity: visuals.railLineOpacity,
                  }}
                />
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              paddingTop: 18,
              borderTop: "1px solid var(--color-outline-variant)",
            }}
          >
            <div className="dash-card-title" style={{ fontSize: 14 }}>
              Horizontal Divider (HR) Lines
            </div>
            <div className="dash-card-sub">
              Separately control the opacity and color of horizontal section
              divider lines (&lt;hr&gt; and blog grid hairlines).
            </div>

            <div className="dash-form-grid" style={{ marginTop: 12 }}>
              <div className="dash-field">
                <label className="dash-label" htmlFor="hr-opacity-slider">
                  <span>HR Lines Opacity</span>
                  <span style={{ opacity: 0.75, fontFamily: "monospace" }}>
                    {Math.round((visuals.hrLineOpacity ?? 1) * 100)}%
                  </span>
                </label>
                <input
                  id="hr-opacity-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={visuals.hrLineOpacity ?? 1}
                  onChange={(e) =>
                    updateVisuals({ hrLineOpacity: Number(e.target.value) })
                  }
                  style={{ width: "100%", accentColor: "var(--color-primary)" }}
                />
                <div className="dash-hint">
                  Controls visibility of horizontal section divider lines (0% - 100%).
                </div>
              </div>

              <div className="dash-field">
                <label className="dash-label" htmlFor="hr-width-slider">
                  <span>HR Lines Width</span>
                  <span style={{ opacity: 0.75, fontFamily: "monospace" }}>
                    {visuals.hrLineWidth ?? 1}px
                  </span>
                </label>
                <input
                  id="hr-width-slider"
                  type="range"
                  min={1}
                  max={4}
                  step={0.5}
                  value={visuals.hrLineWidth ?? 1}
                  onChange={(e) =>
                    updateVisuals({ hrLineWidth: Number(e.target.value) })
                  }
                  style={{ width: "100%", accentColor: "var(--color-primary)" }}
                />
                <div className="dash-hint">
                  Controls thickness of horizontal section divider lines (1px - 4px).
                </div>
              </div>

              <div className="dash-field">
                <ColorField
                  label="HR Lines Color"
                  value={visuals.hrLineColor ?? ""}
                  onChange={(next) => updateVisuals({ hrLineColor: next })}
                  hint="Leave blank to inherit the active theme's horizontal line color."
                />
                {visuals.hrLineColor ? (
                  <button
                    type="button"
                    onClick={() => updateVisuals({ hrLineColor: "" })}
                    className="dash-btn dash-btn--sm"
                    style={{ marginTop: 8, width: "fit-content" }}
                  >
                    Reset to theme default
                  </button>
                ) : null}
              </div>

              <div className="dash-field dash-field--full">
                <span className="dash-label">
                  <span>Live HR Line Preview</span>
                </span>
                <div
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "var(--frame-bg, #030712)",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 16px",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${visuals.hrLineWidth ?? 1}px`,
                      background: visuals.hrLineColor || "var(--lab-grid-line)",
                      opacity: visuals.hrLineOpacity ?? 1,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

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
          Live preview is on: theme and visual line settings preview immediately
          and save directly to Neon PostgreSQL when you click{" "}
          <strong>Save changes</strong>.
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
