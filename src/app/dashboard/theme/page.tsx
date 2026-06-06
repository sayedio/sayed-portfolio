"use client";

import { useMemo } from "react";
import { useSlice } from "@/lib/admin/editor";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { getIcon } from "@/lib/icon-registry";

const DARK_TOKENS: { name: string; varName: string }[] = [
  { name: "Primary", varName: "--color-primary" },
  { name: "On Primary", varName: "--color-on-primary" },
  { name: "Secondary", varName: "--color-secondary" },
  { name: "On Secondary", varName: "--color-on-secondary" },
  { name: "Background", varName: "--color-background" },
  { name: "Surface", varName: "--color-surface" },
  { name: "Surface Container", varName: "--color-surface-container" },
  { name: "On Surface", varName: "--color-on-surface" },
  { name: "On Surface Variant", varName: "--color-on-surface-variant" },
  { name: "Outline", varName: "--color-outline" },
  { name: "Outline Variant", varName: "--color-outline-variant" },
  { name: "Error", varName: "--color-error" },
  { name: "Tertiary", varName: "--color-tertiary" },
];

const LIGHT_TOKENS: { name: string; varName: string }[] = [
  { name: "Primary", varName: "--color-primary" },
  { name: "On Primary", varName: "--color-on-primary" },
  { name: "Secondary", varName: "--color-secondary" },
  { name: "Background", varName: "--color-background" },
  { name: "Surface", varName: "--color-surface" },
  { name: "On Surface", varName: "--color-on-surface" },
  { name: "On Surface Variant", varName: "--color-on-surface-variant" },
  { name: "Outline", varName: "--color-outline" },
  { name: "Error", varName: "--color-error" },
];

export default function ThemePage() {
  const site = useSlice("site");
  const Info = useMemo(() => getIcon("HiOutlineInformationCircle"), []);

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Theme"
        description="Read-only preview of the design tokens. Editing the values lives in globals.css — this page is here so the dashboard can show what's currently shipping."
      />

      <div className="dash-card">
        <div className="dash-card-title">Configuration</div>
        <div className="dash-form-grid">
          <div className="dash-field">
            <div className="dash-label">Default theme</div>
            <div
              className="dash-input"
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              {site.theme.default}
            </div>
          </div>
          <div className="dash-field">
            <div className="dash-label">Storage key</div>
            <div
              className="dash-input dash-input--mono"
              style={{ display: "flex", alignItems: "center" }}
            >
              {site.theme.storageKey}
            </div>
          </div>
        </div>
        <div className="dash-hint" style={{ marginTop: 12, display: "flex", gap: 6 }}>
          {Info ? <Info /> : null}
          Token edits require updating <code>src/app/globals.css</code> directly. Once the
          design system is finished this page will gain an inline editor.
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Dark theme tokens</div>
        <div className="dash-swatch-grid">
          {DARK_TOKENS.map((t) => (
            <div
              key={t.varName}
              className="dash-swatch"
              style={
                {
                  // Force dark swatches even when the page is in light mode
                  colorScheme: "dark",
                } as React.CSSProperties
              }
            >
              <div
                className="dash-swatch-color"
                style={{
                  background: `var(${t.varName})`,
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
                }}
              />
              <div className="dash-swatch-name">{t.name}</div>
              <div className="dash-swatch-value">{t.varName}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="dash-card"
        style={{
          marginTop: 16,
          background: "#ffffff",
          color: "#0f172a",
          borderColor: "#d4d4d8",
        }}
      >
        <div
          className="dash-card-title"
          style={{ color: "#0f172a" }}
        >
          Light theme tokens
        </div>
        <div className="dash-swatch-grid">
          {LIGHT_TOKENS.map((t) => (
            <div key={t.varName} className="dash-swatch" style={{ background: "#f5f5f7" }}>
              <div
                className="dash-swatch-color"
                style={{
                  background: `var(${t.varName})`,
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
                }}
              />
              <div className="dash-swatch-name" style={{ color: "#0f172a" }}>
                {t.name}
              </div>
              <div className="dash-swatch-value" style={{ color: "#5c5f66" }}>
                {t.varName}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
